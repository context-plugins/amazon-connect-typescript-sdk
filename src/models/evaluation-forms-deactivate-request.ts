import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormsDeactivateRequest = {
  /**
   * A version of the evaluation form. If the version property is not provided, the latest version
   * of the evaluation form is deactivated.
   */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormsDeactivateRequestSchema: Schema<EvaluationFormsDeactivateRequest> =
  s.object<EvaluationFormsDeactivateRequest>(
    {
      evaluationFormVersion: s.int(),
      _keysMap: {
        evaluationFormVersion: "EvaluationFormVersion",
      },
    },
    { additionalProperties: s.json() },
  );
