import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFormContentSchema, type EvaluationFormContent } from "./evaluation-form-content.js";
import { evaluationSchema, type Evaluation } from "./evaluation.js";

export type DescribeContactEvaluationResponse = {
  evaluation: Evaluation;
  evaluationForm: EvaluationFormContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactEvaluationResponseSchema: Schema<DescribeContactEvaluationResponse> =
  s.object<DescribeContactEvaluationResponse>(
    {
      evaluation: evaluationSchema,
      evaluationForm: evaluationFormContentSchema,
      _keysMap: {
        evaluation: "Evaluation",
        evaluationForm: "EvaluationForm",
      },
    },
    { additionalProperties: s.json() },
  );
