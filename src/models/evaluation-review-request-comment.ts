import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationReviewRequestComment = {
  /** The text content of the review request comment. */
  comment?: string;
  /** The timestamp when the evaluation review request comment was created. */
  createdTime?: Date;
  /** The user who created the evaluation review request comment. */
  createdBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationReviewRequestCommentSchema: Schema<EvaluationReviewRequestComment> =
  s.object<EvaluationReviewRequestComment>(
    {
      comment: s.optional(s.string()),
      createdTime: s.optional(s.dateTime()),
      createdBy: s.optional(s.string()),
      _keysMap: {
        comment: "Comment",
        createdTime: "CreatedTime",
        createdBy: "CreatedBy",
      },
    },
    { additionalProperties: s.json() },
  );
