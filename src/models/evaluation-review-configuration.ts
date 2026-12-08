import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationReviewNotificationRecipientSchema,
  type EvaluationReviewNotificationRecipient,
} from "./evaluation-review-notification-recipient.js";

export type EvaluationReviewConfiguration = {
  /** List of recipients who should be notified when a review is requested. */
  reviewNotificationRecipients: EvaluationReviewNotificationRecipient[];
  /**
   * Number of days during which a request for review can be submitted for evaluations created from
   * this form.
   */
  eligibilityDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReviewConfigurationSchema: Schema<EvaluationReviewConfiguration> =
  s.object<EvaluationReviewConfiguration>(
    {
      reviewNotificationRecipients: s.array(s.lazy(() => evaluationReviewNotificationRecipientSchema)),
      eligibilityDays: s.optional(s.int()),
      _keysMap: {
        reviewNotificationRecipients: "ReviewNotificationRecipients",
        eligibilityDays: "EligibilityDays",
      },
    },
    { additionalProperties: s.json() },
  );
