import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormNumericQuestionAutomationSchema,
  type EvaluationFormNumericQuestionAutomation,
} from "./evaluation-form-numeric-question-automation.js";
import {
  evaluationFormNumericQuestionOptionSchema,
  type EvaluationFormNumericQuestionOption,
} from "./evaluation-form-numeric-question-option.js";

export type EvaluationFormNumericQuestionProperties = {
  /** The minimum answer value. */
  minValue: number;
  /** The maximum answer value. */
  maxValue: number;
  /** The scoring options of the numeric question. */
  options?: EvaluationFormNumericQuestionOption[];
  /** Exactly one member is set. */
  automation?: EvaluationFormNumericQuestionAutomation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormNumericQuestionPropertiesSchema: Schema<EvaluationFormNumericQuestionProperties> =
  s.object<EvaluationFormNumericQuestionProperties>(
    {
      minValue: s.int(),
      maxValue: s.int(),
      options: s.optional(s.array(s.lazy(() => evaluationFormNumericQuestionOptionSchema))),
      automation: s.optional(s.lazy(() => evaluationFormNumericQuestionAutomationSchema)),
      _keysMap: {
        minValue: "MinValue",
        maxValue: "MaxValue",
        options: "Options",
        automation: "Automation",
      },
    },
    { additionalProperties: s.json() },
  );
