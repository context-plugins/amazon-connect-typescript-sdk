import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseRuleSummary = {
  /** Unique identifier of a case rule. */
  caseRuleId: string;
  /** Name of the case rule. */
  name: string;
  /** The Amazon Resource Name (ARN) of the case rule. */
  caseRuleArn: string;
  /** Possible types for a rule. */
  ruleType: string;
  /** Description of a case rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseRuleSummarySchema: Schema<CaseRuleSummary> = s.object<CaseRuleSummary>(
  {
    caseRuleId: s.string(),
    name: s.string(),
    caseRuleArn: s.string(),
    ruleType: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
