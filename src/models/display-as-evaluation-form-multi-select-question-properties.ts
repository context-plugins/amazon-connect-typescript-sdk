import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Display format for the multi-select question. */
export const DisplayAsEvaluationFormMultiSelectQuestionProperties = {
  Dropdown: "DROPDOWN",
  Checkbox: "CHECKBOX",
} as const;
export type DisplayAsEvaluationFormMultiSelectQuestionProperties =
  | (typeof DisplayAsEvaluationFormMultiSelectQuestionProperties)[keyof typeof DisplayAsEvaluationFormMultiSelectQuestionProperties]
  | (string & {});

export const displayAsEvaluationFormMultiSelectQuestionPropertiesSchema: EnumSchema<DisplayAsEvaluationFormMultiSelectQuestionProperties> =
  s.enumOf<DisplayAsEvaluationFormMultiSelectQuestionProperties>(
    DisplayAsEvaluationFormMultiSelectQuestionProperties,
  );
