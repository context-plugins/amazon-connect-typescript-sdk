import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateContactEvaluationResponse = {
  /** A unique identifier for the contact evaluation. */
  evaluationId: string;
  /** The Amazon Resource Name (ARN) for the contact evaluation resource. */
  evaluationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateContactEvaluationResponseSchema: Schema<UpdateContactEvaluationResponse> =
  s.object<UpdateContactEvaluationResponse>(
    {
      evaluationId: s.string(),
      evaluationArn: s.string(),
      _keysMap: {
        evaluationId: "EvaluationId",
        evaluationArn: "EvaluationArn",
      },
    },
    { additionalProperties: s.json() },
  );
