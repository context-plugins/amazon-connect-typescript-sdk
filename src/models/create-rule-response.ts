import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRuleResponse = {
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  /** A unique identifier for the rule. */
  ruleId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRuleResponseSchema: Schema<CreateRuleResponse> = s.object<CreateRuleResponse>(
  {
    ruleArn: s.string(),
    ruleId: s.string(),
    _keysMap: {
      ruleArn: "RuleArn",
      ruleId: "RuleId",
    },
  },
  { additionalProperties: s.json() },
);
