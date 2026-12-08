import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { evaluationFormSchema, type EvaluationForm } from "./evaluation-form.js";

export type DescribeEvaluationFormResponse = {
  evaluationForm: EvaluationForm;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEvaluationFormResponseSchema: Schema<DescribeEvaluationFormResponse> =
  s.object<DescribeEvaluationFormResponse>(
    {
      evaluationForm: evaluationFormSchema,
      _keysMap: {
        evaluationForm: "EvaluationForm",
      },
    },
    { additionalProperties: s.json() },
  );
