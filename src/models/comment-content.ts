import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommentContent = {
  /** Text in the body of a Comment on a case. */
  body: string;
  /** Type of the text in the box of a Comment on a case. */
  contentType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commentContentSchema: Schema<CommentContent> = s.object<CommentContent>(
  {
    body: s.string(),
    contentType: s.string(),
  },
  { additionalProperties: s.json() },
);
