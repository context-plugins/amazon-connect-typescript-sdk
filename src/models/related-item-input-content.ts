import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesContactSchema, type CasesContact } from "./cases-contact.js";
import { commentContentSchema, type CommentContent } from "./comment-content.js";
import { connectCaseInputContentSchema, type ConnectCaseInputContent } from "./connect-case-input-content.js";
import { customInputContentSchema, type CustomInputContent } from "./custom-input-content.js";
import { fileContentSchema, type FileContent } from "./file-content.js";
import { slaInputContentSchema, type SlaInputContent } from "./sla-input-content.js";

/** Exactly one member is set. */
export type RelatedItemInputContent = {
  contact?: CasesContact;
  comment?: CommentContent;
  file?: FileContent;
  /** Exactly one member is set. */
  sla?: SlaInputContent;
  connectCase?: ConnectCaseInputContent;
  custom?: CustomInputContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemInputContentSchema: Schema<RelatedItemInputContent> =
  s.object<RelatedItemInputContent>(
    {
      contact: s.optional(s.lazy(() => casesContactSchema)),
      comment: s.optional(s.lazy(() => commentContentSchema)),
      file: s.optional(s.lazy(() => fileContentSchema)),
      sla: s.optional(s.lazy(() => slaInputContentSchema)),
      connectCase: s.optional(s.lazy(() => connectCaseInputContentSchema)),
      custom: s.optional(s.lazy(() => customInputContentSchema)),
    },
    { additionalProperties: s.json() },
  );
