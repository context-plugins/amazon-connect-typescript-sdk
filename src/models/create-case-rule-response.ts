import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCaseRuleResponse = {
  /** Unique identifier of a case rule. */
  caseRuleId: string;
  /** The Amazon Resource Name (ARN) of a case rule. */
  caseRuleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCaseRuleResponseSchema: Schema<CreateCaseRuleResponse> = s.object<CreateCaseRuleResponse>(
  {
    caseRuleId: s.string(),
    caseRuleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
