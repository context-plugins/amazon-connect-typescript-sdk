import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type DescribeRuleResponse = {
  rule: Rule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuleResponseSchema: Schema<DescribeRuleResponse> = s.object<DescribeRuleResponse>(
  {
    rule: ruleSchema,
    _keysMap: {
      rule: "Rule",
    },
  },
  { additionalProperties: s.json() },
);
