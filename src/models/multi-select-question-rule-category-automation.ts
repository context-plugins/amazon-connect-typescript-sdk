import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionMultiSelectQuestionRuleCategoryAutomationSchema,
  type ConditionMultiSelectQuestionRuleCategoryAutomation,
} from "./condition-multi-select-question-rule-category-automation.js";

export type MultiSelectQuestionRuleCategoryAutomation = {
  /** The category name for this automation rule. */
  category: string;
  /** The condition for this automation rule. */
  condition: ConditionMultiSelectQuestionRuleCategoryAutomation;
  /** Reference IDs of options for this automation rule. */
  optionRefIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiSelectQuestionRuleCategoryAutomationSchema: Schema<MultiSelectQuestionRuleCategoryAutomation> =
  s.object<MultiSelectQuestionRuleCategoryAutomation>(
    {
      category: s.string(),
      condition: conditionMultiSelectQuestionRuleCategoryAutomationSchema,
      optionRefIds: s.array(s.string()),
      _keysMap: {
        category: "Category",
        condition: "Condition",
        optionRefIds: "OptionRefIds",
      },
    },
    { additionalProperties: s.json() },
  );
