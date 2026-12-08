import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationReviewNotificationRecipientValue = {
  /** The user identifier for the notification recipient. */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReviewNotificationRecipientValueSchema: Schema<EvaluationReviewNotificationRecipientValue> =
  s.object<EvaluationReviewNotificationRecipientValue>(
    {
      userId: s.optional(s.string()),
      _keysMap: {
        userId: "UserId",
      },
    },
    { additionalProperties: s.json() },
  );
