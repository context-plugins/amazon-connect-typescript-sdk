import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The condition to apply for the automation option. If the condition is PRESENT, then the option is
 * applied when the contact data includes the category. Similarly, if the condition is NOT_PRESENT,
 * then the option is applied when the contact data does not include the category.
 */
export const ConditionSingleSelectQuestionRuleCategoryAutomation = {
  Present: "PRESENT",
  NotPresent: "NOT_PRESENT",
} as const;
export type ConditionSingleSelectQuestionRuleCategoryAutomation =
  | (typeof ConditionSingleSelectQuestionRuleCategoryAutomation)[keyof typeof ConditionSingleSelectQuestionRuleCategoryAutomation]
  | (string & {});

export const conditionSingleSelectQuestionRuleCategoryAutomationSchema: EnumSchema<ConditionSingleSelectQuestionRuleCategoryAutomation> =
  s.enumOf<ConditionSingleSelectQuestionRuleCategoryAutomation>(
    ConditionSingleSelectQuestionRuleCategoryAutomation,
  );
