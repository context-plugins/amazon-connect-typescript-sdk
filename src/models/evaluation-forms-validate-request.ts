import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormsValidateRequest = {
  /** The version of the evaluation form to validate. */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormsValidateRequestSchema: Schema<EvaluationFormsValidateRequest> =
  s.object<EvaluationFormsValidateRequest>(
    {
      evaluationFormVersion: s.int(),
      _keysMap: {
        evaluationFormVersion: "EvaluationFormVersion",
      },
    },
    { additionalProperties: s.json() },
  );
