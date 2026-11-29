{
  description = "Reproducible Go dev environment with build and test support";

  # ============================================================
  # INPUTS
  # ============================================================

  inputs = rec {
    nixpkgs-stable.url = "github:NixOS/nixpkgs/nixos-26.05";
    nixpkgs-unstable.url = "github:NixOS/nixpkgs/nixos-unstable";
    nixpkgs = nixpkgs-unstable;
    # ast-grep 0.51.2 exactly. The channel package is a different version, and
    # unstring refuses any other before it scans.
    nixpkgs-ast-grep.url = "github:NixOS/nixpkgs/34209e4f67c988d6a21b19f4ae37672fce52c7da";
    flake-utils.url = "github:numtide/flake-utils";
  };

  # ============================================================
  # OUTPUTS
  # ============================================================

  outputs =
    inputs@{ self
    , nixpkgs
    , nixpkgs-stable
    , nixpkgs-unstable
    , nixpkgs-ast-grep
    , flake-utils
    , ...
    }:
    let
      # ==========================================================
      # PROJECT CONFIGURATION — edit this section for your project
      # ==========================================================

      # Package metadata
      pname = "peasant-labs-schema";

      # Version is derived from the git short rev: this is a -dev/source build,
      # NOT a tagged release. self.shortRev exists only for a clean tree; fall
      # back to dirtyShortRev, then a literal, so `nix build` works on a dirty
      # working tree too. The schema module ships no version-injection var, so
      # this is NOT injected via ldflags (unlike peasant's internal/defaults).
      version = self.shortRev or self.dirtyShortRev or "dev";

      # Go package attribute (e.g., go, go_1_26)
      # Set to null to use the default Go version from nixpkgs
      goAttr = "go_1_26";

      # Vendor hash for buildGoModule. The package builds with proxyVendor, so
      # the hash covers the module graph in go.mod and go.sum and nothing else.
      # A first-party edit, including a new import of a package from a module
      # that is already required, cannot drift it. (Without proxyVendor,
      # `go mod vendor` copies only the imported packages, so a new test import
      # changed the hash with no go.mod or go.sum change.) A local-path
      # `replace` would also leak first-party source; this leaf module has none.
      # TestFlakeVendorsTheWholeModuleGraph and TestVendorHashStableOnFirstPartyEdit
      # guard the two.
      # Recompute ONLY on a go.mod/go.sum dep bump: set this to
      # nixpkgs.lib.fakeHash, run `nix build`, copy the reported `got:` hash here.
      vendorHash = "sha256-xiTMdUe7SybMTRNBy30IMA5TEGgfsvFkA0fzxhTuR/E=";

      # Extra CLI tools available in the dev shell. The contract-gate CLIs
      # (oasdiff / go-apidiff / vacuum) are dev/CI tools and MUST NOT enter
      # go.mod (the leaf-audit test enforces the require set). They are
      # provisioned here so `nix develop` (and CI, which runs through the same
      # flake) is the single dev-dependency manifest:
      #   - vacuum  : Go-native OpenAPI linter, packaged in nixpkgs as vacuum-go
      #               (binary name `vacuum`).
      #   - oasdiff : OpenAPI breaking-change diff — NOT in nixpkgs, so built
      #               from source by the `oasdiff` buildGoModule derivation in the
      #               inner let below and appended to the dev shell there.
      #   - go-apidiff : exported-Go-API breaking-change diff — likewise built
      #               from source by the `go-apidiff` derivation below.
      # The two source-built gates can't be named here (they need `pkgs`, which is
      # only bound inside mkOutputs); they are appended to devShell.packages.
      devTools = pkgs: with pkgs; [
        nodejs_26 # TypeScript bindings generator, typecheck, tests, and package gates
        pnpm # Locked TypeScript dependency installation and package lifecycle
        gopls # LSP
        gotools # goimports, godoc, etc.
        go-tools # staticcheck
        delve # debugger
        golangci-lint # linter suite
        actionlint # lint GitHub Actions workflow YAML (.github/workflows/*.yml)
        vacuum-go # Go-native OpenAPI/Swagger linter (contract gate; binary: vacuum)
        # ast-grep is not taken from this channel. mkOutputs imports the pinned
        # nixpkgs-ast-grep input and appends that package to the dev shell.
      ];

      # Native build dependencies (C libraries, system packages). The schema leaf
      # is pure Go (modernc/zombiezen sqlite are cgo-free), so none are required.
      nativeBuildDeps = pkgs: with pkgs; [
        gitMinimal # tests exercise isolated git-runner failure boundaries
        jq # tests execute the release and merge-gate workflow steps
      ];

      # Extra check commands run during `nix build` after go test
      extraCheckPhase = ''
        # go vet ./...
        # staticcheck ./...
      '';

      # Files to install alongside the binary (relative to src)
      extraInstallPhase = ''
        # mkdir -p $out/share/policies
        # cp authz/policies/*.rego $out/share/policies/
      '';

      # ==========================================================
      # IMPLEMENTATION — you shouldn't need to edit below here
      # ==========================================================

      mkOutputs = nixpkgs-channel: nixpkgs-ast-grep:
        flake-utils.lib.eachDefaultSystem (system:
          let
            pkgs = import nixpkgs-channel {
              inherit system;
            };
            astGrepPkgs = import nixpkgs-ast-grep {
              inherit system;
            };
            ast-grep = assert astGrepPkgs.ast-grep.version == "0.51.2"; astGrepPkgs.ast-grep;

            goPackage =
              if goAttr != null
              then pkgs.${goAttr}
              else pkgs.go;

            # ----------------------------------------------------------
            # Contract-gate CLIs built from source (not in nixpkgs)
            # ----------------------------------------------------------
            # These are dev/CI tools, NEVER go.mod requires (the leaf-audit test
            # enforces that). They are appended to devShell.packages and also
            # exposed as packages.{oasdiff,go-apidiff} so CI can `nix build`
            # them and the synthetic-break tests find them on PATH inside
            # `nix develop`. vendorHash covers each tool's OWN third-party graph;
            # recompute (set to lib.fakeHash, `nix build .#<tool>`, copy `got:`)
            # only on a version bump.

            # oasdiff — OpenAPI breaking-change diff. https://github.com/oasdiff/oasdiff
            oasdiff = pkgs.buildGoModule {
              pname = "oasdiff";
              version = "1.19.1";
              src = pkgs.fetchFromGitHub {
                owner = "oasdiff";
                repo = "oasdiff";
                rev = "v1.19.1";
                hash = "sha256-fAMeFt3bmkxTXZuhGIlazga4lGnTCNIlXEST3NGnjFI=";
              };
              vendorHash = "sha256-+bRE23X6KL2Y7hdXPRxPu3WFPMWrjipINyf+5lJn0Q0=";
              # The CLI main is at the module root; don't build/test the library
              # subpackages (faster, and avoids any network-touching tests).
              subPackages = [ "." ];
              doCheck = false;
              env.CGO_ENABLED = 0;
              ldflags = [ "-s" "-w" ];
              meta = with pkgs.lib; {
                description = "OpenAPI diff and breaking-change detector (contract gate)";
                homepage = "https://github.com/oasdiff/oasdiff";
                license = licenses.asl20;
                mainProgram = "oasdiff";
              };
            };

            # go-apidiff — exported-Go-API breaking-change diff over two git refs.
            # https://github.com/joelanford/go-apidiff
            go-apidiff = pkgs.buildGoModule {
              pname = "go-apidiff";
              version = "0.8.3";
              src = pkgs.fetchFromGitHub {
                owner = "joelanford";
                repo = "go-apidiff";
                rev = "v0.8.3";
                hash = "sha256-qDx+vGmXFdFTMXHT6/5mbsGagvBixsxUkXmNg6dI/SE=";
              };
              vendorHash = "sha256-TEesxbzvlT9VeVujbPzfd6fSQZJMzf/9KoiWECrY7wk=";
              doCheck = false;
              env.CGO_ENABLED = 0;
              ldflags = [ "-s" "-w" ];
              meta = with pkgs.lib; {
                description = "Detect incompatible changes in a Go module's exported API across git refs (contract gate)";
                homepage = "https://github.com/joelanford/go-apidiff";
                license = licenses.asl20;
                mainProgram = "go-apidiff";
              };
            };

            contractGateTools = [ oasdiff go-apidiff ];

            # ----------------------------------------------------------
            # Build
            # ----------------------------------------------------------

            package = pkgs.buildGoModule {
              inherit pname version;
              src = ./.;
              inherit vendorHash;
              # Vendor the whole go.mod/go.sum graph, not only the packages
              # first-party code imports; see vendorHash above.
              proxyVendor = true;

              # Build the schema repo's dev/CI tools. cmd/schema-gen regenerates
              # the OpenAPI specs + Redoc HTML; cmd/release-guard is the release
              # pipeline's release-tag parser (`parse-tag`). The schema module ships NO runtime
              # binary (it is a contract-only leaf). The default `./...` would also
              # try to "build" the library packages, which is fine, but we name the
              # two commands explicitly so the package output is just those tools.
              subPackages = [ "cmd/schema-gen" "cmd/release-guard" ];

              # Pure-Go leaf (no cgo deps) → CGO disabled for a static, portable
              # tool binary.
              env.CGO_ENABLED = 0;

              # Strip debug info for smaller binaries. No -X version injection: the
              # schema module has no internal/defaults.version var.
              ldflags = [
                "-s"
                "-w"
              ];

              nativeBuildInputs = nativeBuildDeps pkgs;

              # The package tests use no network. The cross-repository title
              # fixture runs in CI's contract gates with the pinned tool.
              # No -race: the detector requires cgo and this build is CGO_ENABLED=0;
              # CI's merge queue runs `make race-selective` over the module's
              # concurrency, and `make check RACE=1` is the full race pass.
              checkPhase = ''
                runHook preCheck
                go test ./...
                ${extraCheckPhase}
                runHook postCheck
              '';

              postInstall = extraInstallPhase;

              meta = with pkgs.lib; {
                description = "Peasant public API contract: OpenAPI specs, shared types, fixtures, validators, and migrations (single leaf module)";
                homepage = "https://github.com/peasant-labs/schema";
                # Apache-2.0: the committed root LICENSE file. SPDX-identified so
                # nixpkgs/validators and downstream consumers read the real license.
                license = licenses.asl20;
                mainProgram = "schema-gen";
              };
            };

            # ----------------------------------------------------------
            # Development Shell
            # ----------------------------------------------------------

            devShell = pkgs.mkShell {
              name = "${pname}-dev";
              inputsFrom = [ package ];
              # devTools (incl. vacuum-go from nixpkgs) + the source-built
              # oasdiff/go-apidiff gates, so `nix develop` and CI share one
              # contract-gate toolchain.
              packages = (devTools pkgs) ++ contractGateTools ++ [ ast-grep ];

              shellHook = ''
                echo "Go $(go version | cut -d' ' -f3) dev shell"
                export CGO_ENABLED=1
                [ -f .envrc.local ] && source .envrc.local || true
              '';
            };

          in
          {
            packages.default = package;
            packages.${pname} = package;
            # Contract-gate CLIs, exposed so CI can `nix build .#oasdiff` /
            # `.#go-apidiff` and the dev shell provisions them.
            packages.oasdiff = oasdiff;
            packages.go-apidiff = go-apidiff;

            devShells.default = devShell;

            # Quick check: nix flake check
            checks.build = package;
          }
        );
    in
    mkOutputs nixpkgs nixpkgs-ast-grep;
}
