import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationAcknowledgementSummary = {
  /** The time when an agent acknowledged the evaluation. */
  acknowledgedTime?: Date;
  /** The agent who acknowledged the evaluation. */
  acknowledgedBy?: string;
  /** A comment from the agent when they confirmed they acknowledged the evaluation. */
  acknowledgerComment?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAcknowledgementSummarySchema: Schema<EvaluationAcknowledgementSummary> =
  s.object<EvaluationAcknowledgementSummary>(
    {
      acknowledgedTime: s.optional(s.dateTime()),
      acknowledgedBy: s.optional(s.string()),
      acknowledgerComment: s.optional(s.string()),
      _keysMap: {
        acknowledgedTime: "AcknowledgedTime",
        acknowledgedBy: "AcknowledgedBy",
        acknowledgerComment: "AcknowledgerComment",
      },
    },
    { additionalProperties: s.json() },
  );
