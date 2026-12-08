import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The condition for this automation rule. */
export const ConditionMultiSelectQuestionRuleCategoryAutomation = {
  Present: "PRESENT",
  NotPresent: "NOT_PRESENT",
} as const;
export type ConditionMultiSelectQuestionRuleCategoryAutomation =
  | (typeof ConditionMultiSelectQuestionRuleCategoryAutomation)[keyof typeof ConditionMultiSelectQuestionRuleCategoryAutomation]
  | (string & {});

export const conditionMultiSelectQuestionRuleCategoryAutomationSchema: EnumSchema<ConditionMultiSelectQuestionRuleCategoryAutomation> =
  s.enumOf<ConditionMultiSelectQuestionRuleCategoryAutomation>(
    ConditionMultiSelectQuestionRuleCategoryAutomation,
  );
