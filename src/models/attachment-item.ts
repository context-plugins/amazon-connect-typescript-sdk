import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRealTimeContactAnalysisAttachmentSchema,
  type StatusRealTimeContactAnalysisAttachment,
} from "./status-real-time-contact-analysis-attachment.js";

export type AttachmentItem = {
  /**
   * Describes the MIME file type of the attachment. For a list of supported file types, see Feature
   * specifications in the Amazon Connect Administrator Guide.
   */
  contentType?: string;
  /** A unique identifier for the attachment. */
  attachmentId?: string;
  /** A case-sensitive name of the attachment being uploaded. */
  attachmentName?: string;
  /** Status of the attachment. */
  status?: StatusRealTimeContactAnalysisAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachmentItemSchema: Schema<AttachmentItem> = s.object<AttachmentItem>(
  {
    contentType: s.optional(s.string()),
    attachmentId: s.optional(s.string()),
    attachmentName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRealTimeContactAnalysisAttachmentSchema)),
    _keysMap: {
      contentType: "ContentType",
      attachmentId: "AttachmentId",
      attachmentName: "AttachmentName",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
