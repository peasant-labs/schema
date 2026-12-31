// Code generated from the canonical Go/OpenAPI contract. DO NOT EDIT.
export const canonicalSessionGraphCapabilityFixtures = {
  "requiredNames": {
    "derivation": [
      "legacy-empty",
      "root-null",
      "usage-null",
      "model-only",
      "source-ref-only",
      "count-only-zero",
      "count-only-positive",
      "root-only",
      "purpose-only-interaction",
      "purpose-only-delegated",
      "purpose-only-helper",
      "purpose-only-unknown",
      "relationship-only",
      "main-deeper-provenance",
      "folded-call-provenance",
      "folded-result-provenance",
      "earlier-only",
      "earlier-nested-tool-native-usage-model",
      "navigation-only-read",
      "retained-accumulates-all",
      "thinking-level-session-seed",
      "thinking-level-raw-only-seed",
      "thinking-level-root-turn",
      "thinking-level-earlier-nested-turn",
      "thinking-level-absent-needs-no-token",
      "content-parts-root-text-only",
      "content-parts-root-image",
      "content-parts-published-image",
      "content-parts-earlier-nested"
    ],
    "reader": [
      "advertisement-omitted",
      "advertisement-empty",
      "advertisement-null",
      "advertisement-unknown-duplicate-unordered",
      "advertisement-future-suffix",
      "advertisement-retained-duplicate"
    ],
    "producer": [
      "producer-canonical-four",
      "producer-unsorted-four",
      "producer-duplicate",
      "producer-unknown",
      "producer-canonical-retained",
      "producer-unsorted-retained",
      "producer-duplicate-retained",
      "producer-canonical-thinking-level",
      "producer-unsorted-thinking-level"
    ]
  },
  "derivation": {
    "cases": [
      {
        "name": "retained-accumulates-all",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Retained evidence accumulates every existing preservation requirement"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"harness\":\"pi\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":1,\"purpose\":\"interaction\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"depth\":0,\"content\":\"\",\"timestamp\":\"2020-01-01T00:00:00Z\",\"sourceEntryRef\":\"e1\",\"observedModel\":\"provider/model\",\"thinkingLevel\":\"ultra\",\"thinkingLevelRaw\":\"custom\",\"usage\":{\"ownerId\":\"u1\",\"sourceEntryRef\":\"e1\",\"scope\":\"assistant\",\"completeness\":\"unknown\"},\"toolCalls\":[{\"id\":\"t1\",\"name\":\"tool\",\"namespace\":\"extension\",\"arguments\":\"\",\"result\":\"\"}]}],\"nativeMetadata\":[{\"id\":\"n1\",\"kind\":\"pi.custom.data\",\"source\":{\"entryRef\":\"custom1\",\"sourceType\":\"pi.custom\"},\"customType\":\"extension\",\"data\":{}}],\"diagnostics\":{\"partial\":true},\"retainedUnknown\":[{\"sourceRef\":\"source-0\",\"recordIndex\":2,\"position\":4,\"pointer\":\"\",\"namespace\":\"record\",\"kind\":\"future\",\"payload\":\"{\\\"type\\\":\\\"future\\\"}\"}]}"
        },
        "expected": {
          "capabilities": [
            "detailed_usage_v1",
            "native_metadata_v1",
            "observed_model_v1",
            "retained_unknown_v1",
            "session_graph_provenance_v1",
            "thinking_level_v1",
            "tool_namespace_v1"
          ]
        }
      },
      {
        "name": "legacy-empty",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "omits optional evidence"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[]}"
        },
        "expected": {}
      },
      {
        "name": "root-null",
        "classification": "must-pass",
        "provenance": {
          "source": "boundary",
          "ref": "Go nil parity"
        },
        "mutation": {
          "description": "decodes null root as absent"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"rootSessionId\":null,\"turns\":[]}"
        },
        "expected": {}
      },
      {
        "name": "usage-null",
        "classification": "must-pass",
        "provenance": {
          "source": "boundary",
          "ref": "Go nil parity"
        },
        "mutation": {
          "description": "decodes null usage as absent"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\",\"usage\":null}]}"
        },
        "expected": {}
      },
      {
        "name": "model-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds model seed"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"model\":\"seed/model\",\"turns\":[]}"
        },
        "expected": {}
      },
      {
        "name": "source-ref-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds source ref"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"user\",\"sourceEntryRef\":\"e1\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {}
      },
      {
        "name": "count-only-zero",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "measures zero submissions"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"inputSubmissionCount\":0,\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "count-only-positive",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "measures positive submissions"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"inputSubmissionCount\":1,\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "root-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds root"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"rootSessionId\":\"00000000-0000-4000-8000-000000000001\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "purpose-only-interaction",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds interaction purpose"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"purpose\":\"interaction\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "purpose-only-delegated",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds delegated purpose"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"purpose\":\"delegated_work\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "purpose-only-helper",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds helper purpose"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"purpose\":\"helper_review\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "purpose-only-unknown",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds unknown purpose"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"purpose\":\"unknown\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "relationship-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds relationship"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"relationships\":[{\"kind\":\"started_by\",\"targetState\":\"unknown\",\"evidence\":\"unknown\"}],\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "main-deeper-provenance",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-11"
        },
        "mutation": {
          "description": "adds nonroot provenance"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":2,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"},{\"index\":1,\"role\":\"assistant\",\"depth\":1,\"parentIndex\":0,\"provenance\":{\"origin\":\"unknown\",\"actor\":\"unknown\",\"delivery\":\"unknown\",\"ownership\":\"uncertain\",\"evidence\":\"unknown\",\"inputModality\":\"unknown\"},\"content\":\"\",\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "folded-call-provenance",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-11"
        },
        "mutation": {
          "description": "adds call provenance"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"toolCalls\":[{\"id\":\"t1\",\"callProvenance\":{\"origin\":\"unknown\",\"actor\":\"unknown\",\"delivery\":\"unknown\",\"ownership\":\"uncertain\",\"evidence\":\"unknown\",\"inputModality\":\"unknown\"},\"name\":\"\",\"arguments\":\"\",\"result\":\"\"}],\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "folded-result-provenance",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-11"
        },
        "mutation": {
          "description": "adds result provenance"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"toolCalls\":[{\"id\":\"t1\",\"resultProvenance\":{\"origin\":\"unknown\",\"actor\":\"unknown\",\"delivery\":\"unknown\",\"ownership\":\"uncertain\",\"evidence\":\"unknown\",\"inputModality\":\"unknown\"},\"name\":\"\",\"arguments\":\"\",\"result\":\"\"}],\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "earlier-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds empty retained section"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[],\"earlierHistory\":[{\"state\":\"uncertain_migrated\",\"turns\":[]}]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "earlier-nested-tool-native-usage-model",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "combines valid Pi earlier evidence"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"pi\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[],\"earlierHistory\":[{\"state\":\"uncertain_migrated\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"},{\"index\":1,\"role\":\"assistant\",\"depth\":1,\"parentIndex\":0,\"observedModel\":\"provider/model\",\"provenance\":{\"origin\":\"unknown\",\"actor\":\"unknown\",\"delivery\":\"unknown\",\"ownership\":\"uncertain\",\"evidence\":\"unknown\",\"inputModality\":\"unknown\"},\"sourceEntryRef\":\"e_assistant\",\"usage\":{\"ownerId\":\"u_assistant\",\"sourceEntryRef\":\"e_assistant\",\"scope\":\"assistant\",\"completeness\":\"unknown\"},\"toolCalls\":[{\"id\":\"t1\",\"resultEntryRef\":\"e_result\",\"usage\":{\"ownerId\":\"u_tool\",\"sourceEntryRef\":\"e_result\",\"scope\":\"tool\",\"completeness\":\"unknown\"},\"name\":\"\",\"arguments\":\"\",\"result\":\"\"}],\"content\":\"\",\"timestamp\":\"2020-01-01T00:00:00Z\"}],\"nativeMetadata\":[{\"id\":\"n1\",\"kind\":\"pi.toolresult.details\",\"source\":{\"entryRef\":\"e_result\",\"sourceType\":\"pi.message\",\"messageRole\":\"toolResult\"},\"attachment\":{\"turnIndex\":1,\"toolCallId\":\"t1\"},\"data\":{}}]}]}"
        },
        "expected": {
          "capabilities": [
            "detailed_usage_v1",
            "native_metadata_v1",
            "observed_model_v1",
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "navigation-only-read",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "separates read metadata from durable detail"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[]}",
          "readJSON": "{\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"id\":\"child\",\"harness\":\"claude-code\",\"turns\":[],\"relationshipNavigation\":[]}",
          "rejectedDurableJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[],\"relationshipNavigation\":[]}"
        },
        "expected": {}
      },
      {
        "name": "thinking-level-session-seed",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation thinking_level_v1"
        },
        "mutation": {
          "description": "adds only the session-level thinking level seed"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"codex\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"thinkingLevel\":\"high\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "thinking_level_v1"
          ]
        }
      },
      {
        "name": "thinking-level-raw-only-seed",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation thinking_level_v1"
        },
        "mutation": {
          "description": "adds only an unmapped raw session spelling"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"codex\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"thinkingLevelRaw\":\"custom\",\"turns\":[]}"
        },
        "expected": {
          "capabilities": [
            "thinking_level_v1"
          ]
        }
      },
      {
        "name": "thinking-level-root-turn",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation thinking_level_v1"
        },
        "mutation": {
          "description": "adds a level on a root assistant turn"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"codex\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"thinkingLevel\":\"off\",\"thinkingLevelRaw\":\"none\",\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {
          "capabilities": [
            "thinking_level_v1"
          ]
        }
      },
      {
        "name": "thinking-level-earlier-nested-turn",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation thinking_level_v1"
        },
        "mutation": {
          "description": "adds a level on a nested earlier-history assistant turn"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"codex\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[],\"earlierHistory\":[{\"state\":\"uncertain_migrated\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"},{\"index\":1,\"role\":\"assistant\",\"content\":\"\",\"depth\":1,\"parentIndex\":0,\"thinkingLevel\":\"medium\",\"timestamp\":\"2020-01-01T00:00:00Z\"}]}]}"
        },
        "expected": {
          "capabilities": [
            "session_graph_provenance_v1",
            "thinking_level_v1"
          ]
        }
      },
      {
        "name": "thinking-level-absent-needs-no-token",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation thinking_level_v1"
        },
        "mutation": {
          "description": "omits every thinking level field"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"codex\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\"}]}"
        },
        "expected": {}
      },
      {
        "name": "content-parts-root-text-only",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation content_parts_v1"
        },
        "mutation": {
          "description": "adds one ordered text part to a root turn"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"user\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\",\"contentParts\":[{\"type\":\"text\",\"text\":\"look\"}]}]}"
        },
        "expected": {
          "capabilities": [
            "content_parts_v1"
          ]
        }
      },
      {
        "name": "content-parts-root-image",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation content_parts_v1"
        },
        "mutation": {
          "description": "adds one inline local image part to a root turn"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"user\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\",\"contentParts\":[{\"type\":\"image\",\"image\":{\"ref\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\"mediaType\":\"image/png\",\"byteSize\":2048}}]}]}"
        },
        "expected": {
          "capabilities": [
            "content_parts_v1"
          ]
        }
      },
      {
        "name": "content-parts-published-image",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation published_images_v1"
        },
        "mutation": {
          "description": "gives the image part its file"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":1,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[{\"index\":0,\"role\":\"user\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\",\"contentParts\":[{\"type\":\"image\",\"image\":{\"ref\":\"a33d733c2af2a9899ceee25d87998e92d5612ca829f4ac7666e5fb0465ed8c45\",\"mediaType\":\"image/png\",\"byteSize\":67,\"width\":1,\"height\":1,\"data\":\"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGOoBwAAgQCA05RTSgAAAABJRU5ErkJggg==\"}}]}]}"
        },
        "expected": {
          "capabilities": [
            "content_parts_v1",
            "published_images_v1"
          ]
        }
      },
      {
        "name": "content-parts-earlier-nested",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation content_parts_v1"
        },
        "mutation": {
          "description": "adds an ordered text part inside an earlier-history partition"
        },
        "input": {
          "detailJSON": "{\"id\":\"fixture-session\",\"startTime\":\"2020-01-01T00:00:00Z\",\"endTime\":\"2020-01-01T00:00:00Z\",\"durationMins\":0,\"totalTokens\":0,\"tokensIn\":0,\"tokensOut\":0,\"turnCount\":0,\"toolCallCount\":0,\"harness\":\"claude-code\",\"outcome\":\"resolved\",\"sessionOrigin\":\"unknown\",\"turns\":[],\"earlierHistory\":[{\"state\":\"uncertain_migrated\",\"turns\":[{\"index\":0,\"role\":\"assistant\",\"content\":\"\",\"depth\":0,\"timestamp\":\"2020-01-01T00:00:00Z\",\"contentParts\":[{\"type\":\"text\",\"text\":\"look\"}]}]}]}"
        },
        "expected": {
          "capabilities": [
            "content_parts_v1",
            "session_graph_provenance_v1"
          ]
        }
      }
    ]
  },
  "reader": {
    "cases": [
      {
        "name": "advertisement-retained-duplicate",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Exact retained token survives forward-open discovery"
        },
        "input": {
          "json": "{\"contentCapabilities\":[\"retained_unknown_v1\",\"retained_unknown_v2\",\"retained_unknown_v1\",\"session_graph_provenance_v1\"]}"
        },
        "expected": {
          "known": [
            "retained_unknown_v1",
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "advertisement-omitted",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "omits list"
        },
        "input": {
          "json": "{}"
        },
        "expected": {
          "missing": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "advertisement-empty",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "supplies empty list"
        },
        "input": {
          "json": "{\"contentCapabilities\":[]}"
        },
        "expected": {
          "missing": [
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "advertisement-null",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "supplies null list"
        },
        "input": {
          "json": "{\"contentCapabilities\":null}"
        },
        "expected": {
          "errorContains": "contentCapabilities is null"
        }
      },
      {
        "name": "advertisement-unknown-duplicate-unordered",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "combines tolerated reader forms"
        },
        "input": {
          "json": "{\"contentCapabilities\":[\"session_graph_provenance_v1\",\"future_v9\",\"observed_model_v1\",\"session_graph_provenance_v1\"]}"
        },
        "expected": {
          "known": [
            "observed_model_v1",
            "session_graph_provenance_v1"
          ]
        }
      },
      {
        "name": "advertisement-future-suffix",
        "classification": "must-pass",
        "provenance": {
          "source": "boundary",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "substitutes opaque v2 suffix"
        },
        "input": {
          "json": "{\"contentCapabilities\":[\"session_graph_provenance_v2\"]}"
        },
        "expected": {
          "missing": [
            "session_graph_provenance_v1"
          ]
        }
      }
    ]
  },
  "producer": {
    "cases": [
      {
        "name": "producer-canonical-retained",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Emits sorted accumulated inventory"
        },
        "input": {
          "tokens": [
            "detailed_usage_v1",
            "native_metadata_v1",
            "observed_model_v1",
            "retained_unknown_v1",
            "session_graph_provenance_v1",
            "tool_namespace_v1"
          ]
        },
        "expected": {
          "accepted": true
        }
      },
      {
        "name": "producer-unsorted-retained",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Retained token out of canonical order refuses"
        },
        "input": {
          "tokens": [
            "retained_unknown_v1",
            "observed_model_v1"
          ]
        },
        "expected": {
          "errorContains": "canonical lexicographic order"
        }
      },
      {
        "name": "producer-duplicate-retained",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Duplicate retained token refuses"
        },
        "input": {
          "tokens": [
            "retained_unknown_v1",
            "retained_unknown_v1"
          ]
        },
        "expected": {
          "errorContains": "duplicated"
        }
      },
      {
        "name": "producer-canonical-four",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "emits sorted inventory"
        },
        "input": {
          "tokens": [
            "detailed_usage_v1",
            "native_metadata_v1",
            "observed_model_v1",
            "session_graph_provenance_v1"
          ]
        },
        "expected": {
          "accepted": true
        }
      },
      {
        "name": "producer-unsorted-four",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "swaps sorted tokens"
        },
        "input": {
          "tokens": [
            "native_metadata_v1",
            "detailed_usage_v1",
            "observed_model_v1",
            "session_graph_provenance_v1"
          ]
        },
        "expected": {
          "errorContains": "canonical lexicographic order"
        }
      },
      {
        "name": "producer-duplicate",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "duplicates graph token"
        },
        "input": {
          "tokens": [
            "session_graph_provenance_v1",
            "session_graph_provenance_v1"
          ]
        },
        "expected": {
          "errorContains": "duplicated"
        }
      },
      {
        "name": "producer-unknown",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "section-12.4"
        },
        "mutation": {
          "description": "adds unknown token"
        },
        "input": {
          "tokens": [
            "future_v9"
          ]
        },
        "expected": {
          "errorContains": "unknown token"
        }
      },
      {
        "name": "producer-canonical-thinking-level",
        "classification": "must-pass",
        "provenance": {
          "source": "requirement",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Emits the full sorted inventory including thinking_level_v1"
        },
        "input": {
          "tokens": [
            "detailed_usage_v1",
            "native_metadata_v1",
            "observed_model_v1",
            "retained_unknown_v1",
            "session_graph_provenance_v1",
            "thinking_level_v1",
            "tool_namespace_v1"
          ]
        },
        "expected": {
          "accepted": true
        }
      },
      {
        "name": "producer-unsorted-thinking-level",
        "classification": "must-fail",
        "provenance": {
          "source": "boundary",
          "ref": "content-capability-negotiation"
        },
        "mutation": {
          "description": "Places thinking_level_v1 after tool_namespace_v1"
        },
        "input": {
          "tokens": [
            "tool_namespace_v1",
            "thinking_level_v1"
          ]
        },
        "expected": {
          "errorContains": "canonical lexicographic order"
        }
      }
    ]
  }
} as const;
