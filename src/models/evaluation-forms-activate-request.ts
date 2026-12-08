import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormsActivateRequest = {
  /**
   * The version of the evaluation form to activate. If the version property is not provided, the
   * latest version of the evaluation form is activated.
   */
  evaluationFormVersion: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormsActivateRequestSchema: Schema<EvaluationFormsActivateRequest> =
  s.object<EvaluationFormsActivateRequest>(
    {
      evaluationFormVersion: s.int(),
      _keysMap: {
        evaluationFormVersion: "EvaluationFormVersion",
      },
    },
    { additionalProperties: s.json() },
  );
