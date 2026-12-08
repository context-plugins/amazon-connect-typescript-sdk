import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationAcknowledgement = {
  /** When the agent acknowledged the evaluation. */
  acknowledgedTime: Date;
  /** The agent who acknowledged the evaluation. */
  acknowledgedBy: string;
  /** A comment from the agent when they confirmed they acknowledged the evaluation. */
  acknowledgerComment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAcknowledgementSchema: Schema<EvaluationAcknowledgement> =
  s.object<EvaluationAcknowledgement>(
    {
      acknowledgedTime: s.dateTime(),
      acknowledgedBy: s.string(),
      acknowledgerComment: s.optional(s.string()),
      _keysMap: {
        acknowledgedTime: "AcknowledgedTime",
        acknowledgedBy: "AcknowledgedBy",
        acknowledgerComment: "AcknowledgerComment",
      },
    },
    { additionalProperties: s.json() },
  );
