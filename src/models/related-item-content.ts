import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { commentContentSchema, type CommentContent } from "./comment-content.js";
import { connectCaseContentSchema, type ConnectCaseContent } from "./connect-case-content.js";
import { contactContentSchema, type ContactContent } from "./contact-content.js";
import { customContentSchema, type CustomContent } from "./custom-content.js";
import { fileContentSchema, type FileContent } from "./file-content.js";
import { slaContentSchema, type SlaContent } from "./sla-content.js";

/** Exactly one member is set. */
export type RelatedItemContent = {
  contact?: ContactContent;
  comment?: CommentContent;
  file?: FileContent;
  sla?: SlaContent;
  connectCase?: ConnectCaseContent;
  custom?: CustomContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemContentSchema: Schema<RelatedItemContent> = s.object<RelatedItemContent>(
  {
    contact: s.optional(s.lazy(() => contactContentSchema)),
    comment: s.optional(s.lazy(() => commentContentSchema)),
    file: s.optional(s.lazy(() => fileContentSchema)),
    sla: s.optional(s.lazy(() => slaContentSchema)),
    connectCase: s.optional(s.lazy(() => connectCaseContentSchema)),
    custom: s.optional(s.lazy(() => customContentSchema)),
  },
  { additionalProperties: s.json() },
);
