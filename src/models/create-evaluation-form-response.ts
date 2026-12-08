import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEvaluationFormResponse = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEvaluationFormResponseSchema: Schema<CreateEvaluationFormResponse> =
  s.object<CreateEvaluationFormResponse>(
    {
      evaluationFormId: s.string(),
      evaluationFormArn: s.string(),
      _keysMap: {
        evaluationFormId: "EvaluationFormId",
        evaluationFormArn: "EvaluationFormArn",
      },
    },
    { additionalProperties: s.json() },
  );
