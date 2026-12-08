import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldOptionsCaseRuleSchema, type FieldOptionsCaseRule } from "./field-options-case-rule.js";
import { hiddenCaseRuleSchema, type HiddenCaseRule } from "./hidden-case-rule.js";
import { requiredCaseRuleSchema, type RequiredCaseRule } from "./required-case-rule.js";

/** Exactly one member is set. */
export type CaseRuleDetails = {
  required?: RequiredCaseRule;
  fieldOptions?: FieldOptionsCaseRule;
  hidden?: HiddenCaseRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseRuleDetailsSchema: Schema<CaseRuleDetails> = s.object<CaseRuleDetails>(
  {
    required: s.optional(s.lazy(() => requiredCaseRuleSchema)),
    fieldOptions: s.optional(s.lazy(() => fieldOptionsCaseRuleSchema)),
    hidden: s.optional(s.lazy(() => hiddenCaseRuleSchema)),
  },
  { additionalProperties: s.json() },
);
