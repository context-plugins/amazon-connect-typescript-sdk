import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesBooleanConditionSchema, type CasesBooleanCondition } from "./cases-boolean-condition.js";

export type RequiredCaseRule = {
  /**
   * The value of the rule (that is, whether the field is required) should none of the conditions
   * evaluate to true.
   */
  defaultValue: boolean;
  /**
   * List of conditions for the required rule; the first condition to evaluate to true dictates the
   * value of the rule.
   */
  conditions: CasesBooleanCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requiredCaseRuleSchema: Schema<RequiredCaseRule> = s.object<RequiredCaseRule>(
  {
    defaultValue: s.boolean(),
    conditions: s.array(s.lazy(() => casesBooleanConditionSchema)),
  },
  { additionalProperties: s.json() },
);
