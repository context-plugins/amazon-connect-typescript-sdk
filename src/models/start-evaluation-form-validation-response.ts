import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartEvaluationFormValidationResponse = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** A version of the evaluation form. */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startEvaluationFormValidationResponseSchema: Schema<StartEvaluationFormValidationResponse> =
  s.object<StartEvaluationFormValidationResponse>(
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
