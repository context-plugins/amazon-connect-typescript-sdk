import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEvaluationFormResponse = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the contact evaluation resource. */
  evaluationFormArn: string;
  /** The version of the updated evaluation form resource. */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEvaluationFormResponseSchema: Schema<UpdateEvaluationFormResponse> =
  s.object<UpdateEvaluationFormResponse>(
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
