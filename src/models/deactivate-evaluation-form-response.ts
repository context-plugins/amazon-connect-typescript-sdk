import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeactivateEvaluationFormResponse = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** The version of the deactivated evaluation form resource. */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deactivateEvaluationFormResponseSchema: Schema<DeactivateEvaluationFormResponse> =
  s.object<DeactivateEvaluationFormResponse>(
    {
      evaluationFormId: s.string(),
      evaluationFormArn: s.string(),
      evaluationFormVersion: s.int(),
      _keysMap: {
        evaluationFormId: "EvaluationFormId",
        evaluationFormArn: "EvaluationFormArn",
        evaluationFormVersion: "EvaluationFormVersion",
      },
    },
    { additionalProperties: s.json() },
  );
