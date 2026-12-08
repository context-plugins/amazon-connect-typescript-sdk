import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationReviewRequestCommentSchema,
  type EvaluationReviewRequestComment,
} from "./evaluation-review-request-comment.js";

export type EvaluationReviewMetadata = {
  /** The unique identifier for the evaluation review. */
  reviewId?: string;
  /** The timestamp when the evaluation review was requested. */
  requestedTime?: Date;
  /** The user who requested the evaluation review. */
  requestedBy?: string;
  /** The timestamp when the evaluation review was created. */
  createdTime?: Date;
  /** The user who created the evaluation review. */
  createdBy?: string;
  /** Comments provided when requesting the evaluation review. */
  reviewRequestComments: EvaluationReviewRequestComment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReviewMetadataSchema: Schema<EvaluationReviewMetadata> =
  s.object<EvaluationReviewMetadata>(
    {
      reviewId: s.optional(s.string()),
      requestedTime: s.optional(s.dateTime()),
      requestedBy: s.optional(s.string()),
      createdTime: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      reviewRequestComments: s.array(s.lazy(() => evaluationReviewRequestCommentSchema)),
      _keysMap: {
        reviewId: "ReviewId",
        requestedTime: "RequestedTime",
        requestedBy: "RequestedBy",
        createdTime: "CreatedTime",
        createdBy: "CreatedBy",
        reviewRequestComments: "ReviewRequestComments",
      },
    },
    { additionalProperties: s.json() },
  );
