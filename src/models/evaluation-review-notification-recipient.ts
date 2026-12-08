import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationReviewNotificationRecipientValueSchema,
  type EvaluationReviewNotificationRecipientValue,
} from "./evaluation-review-notification-recipient-value.js";

export type EvaluationReviewNotificationRecipient = {
  /** The type of notification recipient. @default "USER_ID" */
  type?: "USER_ID";
  value: EvaluationReviewNotificationRecipientValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReviewNotificationRecipientSchema: Schema<EvaluationReviewNotificationRecipient> =
  s.object<EvaluationReviewNotificationRecipient>(
    {
      type: s.defaulted(s.literal("USER_ID"), "USER_ID"),
      value: evaluationReviewNotificationRecipientValueSchema,
      _keysMap: {
        type: "Type",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
