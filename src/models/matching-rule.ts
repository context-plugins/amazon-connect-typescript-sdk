import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MatchingRule = {
  /**
   * A single rule level of the MatchRules. Configures how the rule-based matching process should
   * match profiles.
   */
  rule: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingRuleSchema: Schema<MatchingRule> = s.object<MatchingRule>(
  {
    rule: s.array(s.string()),
    _keysMap: {
      rule: "Rule",
    },
  },
  { additionalProperties: s.json() },
);
