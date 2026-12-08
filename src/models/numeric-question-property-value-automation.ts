import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { labelSchema, type Label } from "./label.js";

export type NumericQuestionPropertyValueAutomation = {
  /** The property label of the automation. */
  label: Label;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numericQuestionPropertyValueAutomationSchema: Schema<NumericQuestionPropertyValueAutomation> =
  s.object<NumericQuestionPropertyValueAutomation>(
    {
      label: labelSchema,
      _keysMap: {
        label: "Label",
      },
    },
    { additionalProperties: s.json() },
  );
