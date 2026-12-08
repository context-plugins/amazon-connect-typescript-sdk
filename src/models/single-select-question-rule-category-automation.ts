import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conditionSingleSelectQuestionRuleCategoryAutomationSchema,
  type ConditionSingleSelectQuestionRuleCategoryAutomation,
} from "./condition-single-select-question-rule-category-automation.js";

export type SingleSelectQuestionRuleCategoryAutomation = {
  /**
   * The category name, as defined in Rules. This is equivalent to a conversational analytics rule
   * with the same name: the automation option is applied based on whether that rule matched the
   * contact. For more information about creating rules, see Create rules in the Connect Customer
   * Administrator Guide.
   */
  category: string;
  /**
   * The condition to apply for the automation option. If the condition is PRESENT, then the option
   * is applied when the contact data includes the category. Similarly, if the condition is
   * NOT_PRESENT, then the option is applied when the contact data does not include the category.
   */
  condition: ConditionSingleSelectQuestionRuleCategoryAutomation;
  /** The identifier of the answer option. */
  optionRefId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const singleSelectQuestionRuleCategoryAutomationSchema: Schema<SingleSelectQuestionRuleCategoryAutomation> =
  s.object<SingleSelectQuestionRuleCategoryAutomation>(
    {
      category: s.string(),
      condition: conditionSingleSelectQuestionRuleCategoryAutomationSchema,
      optionRefId: s.string(),
      _keysMap: {
        category: "Category",
        condition: "Condition",
        optionRefId: "OptionRefId",
      },
    },
    { additionalProperties: s.json() },
  );
