import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { parse } from "yaml";
import * as root from "../dist/index.js";

const fixture = parse(await readFile(new URL("../../testdata/village_collective_settings.yaml", import.meta.url), "utf8"));

test("legacy acceptance modes map to their pair and back", () => {
  for (const row of fixture.legacy_rows) {
    const pair = root.villageCollectivePoliciesForAcceptanceMode(row.acceptance_mode);
    assert.deepEqual({ ...pair }, { join_policy: row.join_policy, review_policy: row.review_policy });
    assert.equal(root.villageCollectiveAcceptanceModeForPolicies(pair.join_policy, pair.review_policy), row.acceptance_mode);
  }
});

test("every join and review pair maps to the fixture's acceptance mode", () => {
  assert.equal(fixture.pair_table.length, root.AllVillageCollectiveJoinPolicies.length * root.AllVillageCollectiveReviewPolicies.length);
  for (const join of root.AllVillageCollectiveJoinPolicies) {
    for (const review of root.AllVillageCollectiveReviewPolicies) {
      const row = fixture.pair_table.find((candidate) => candidate.join_policy === join && candidate.review_policy === review);
      assert.ok(row, `pair ${join}/${review} is missing from the fixture`);
      assert.equal(root.villageCollectiveAcceptanceModeForPolicies(join, review), row.acceptance_mode);
    }
  }
});

for (const refusal of fixture.mapping_refusals) test(`mapping refuses: ${refusal.name}`, () => {
  const call = refusal.acceptance_mode !== undefined
    ? () => root.villageCollectivePoliciesForAcceptanceMode(refusal.acceptance_mode)
    : () => root.villageCollectiveAcceptanceModeForPolicies(refusal.join_policy, refusal.review_policy);
  assert.throws(call, (error) => error instanceof TypeError && error.message.includes(refusal.error_contains));
});
