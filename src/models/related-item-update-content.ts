import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentUpdateContentSchema, type CommentUpdateContent } from "./comment-update-content.js";
import { customUpdateContentSchema, type CustomUpdateContent } from "./custom-update-content.js";

/** Exactly one member is set. */
export type RelatedItemUpdateContent = {
  comment?: CommentUpdateContent;
  custom?: CustomUpdateContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemUpdateContentSchema: Schema<RelatedItemUpdateContent> =
  s.object<RelatedItemUpdateContent>(
    {
      comment: s.optional(s.lazy(() => commentUpdateContentSchema)),
      custom: s.optional(s.lazy(() => customUpdateContentSchema)),
    },
    { additionalProperties: s.json() },
  );
