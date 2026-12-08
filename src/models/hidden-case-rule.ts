import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesBooleanConditionSchema, type CasesBooleanCondition } from "./cases-boolean-condition.js";

export type HiddenCaseRule = {
  /** Whether the field is hidden when no conditions match. */
  defaultValue: boolean;
  /** A list of conditions that determine field visibility. */
  conditions: CasesBooleanCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hiddenCaseRuleSchema: Schema<HiddenCaseRule> = s.object<HiddenCaseRule>(
  {
    defaultValue: s.boolean(),
    conditions: s.array(s.lazy(() => casesBooleanConditionSchema)),
  },
  { additionalProperties: s.json() },
);
