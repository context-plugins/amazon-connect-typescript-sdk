import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormMultiSelectQuestionPropertiesSchema,
  type EvaluationFormMultiSelectQuestionProperties,
} from "./evaluation-form-multi-select-question-properties.js";
import {
  evaluationFormNumericQuestionPropertiesSchema,
  type EvaluationFormNumericQuestionProperties,
} from "./evaluation-form-numeric-question-properties.js";
import {
  evaluationFormSingleSelectQuestionPropertiesSchema,
  type EvaluationFormSingleSelectQuestionProperties,
} from "./evaluation-form-single-select-question-properties.js";
import {
  evaluationFormTextQuestionPropertiesSchema,
  type EvaluationFormTextQuestionProperties,
} from "./evaluation-form-text-question-properties.js";

/** Exactly one member is set. */
export type EvaluationFormQuestionTypeProperties = {
  numeric?: EvaluationFormNumericQuestionProperties;
  singleSelect?: EvaluationFormSingleSelectQuestionProperties;
  text?: EvaluationFormTextQuestionProperties;
  multiSelect?: EvaluationFormMultiSelectQuestionProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormQuestionTypePropertiesSchema: Schema<EvaluationFormQuestionTypeProperties> =
  s.object<EvaluationFormQuestionTypeProperties>(
    {
      numeric: s.optional(s.lazy(() => evaluationFormNumericQuestionPropertiesSchema)),
      singleSelect: s.optional(s.lazy(() => evaluationFormSingleSelectQuestionPropertiesSchema)),
      text: s.optional(s.lazy(() => evaluationFormTextQuestionPropertiesSchema)),
      multiSelect: s.optional(s.lazy(() => evaluationFormMultiSelectQuestionPropertiesSchema)),
      _keysMap: {
        numeric: "Numeric",
        singleSelect: "SingleSelect",
        text: "Text",
        multiSelect: "MultiSelect",
      },
    },
    { additionalProperties: s.json() },
  );
