import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRealTimeContactAnalysisAttachmentSchema,
  type StatusRealTimeContactAnalysisAttachment,
} from "./status-real-time-contact-analysis-attachment.js";

export type RealTimeContactAnalysisAttachment = {
  /** A case-sensitive name of the attachment being uploaded. Can be redacted. */
  attachmentName: string;
  /**
   * Describes the MIME file type of the attachment. For a list of supported file types, see Feature
   * specifications in the Connect Customer Administrator Guide.
   */
  contentType?: string;
  /** A unique identifier for the attachment. */
  attachmentId: string;
  /** Status of the attachment. */
  status?: StatusRealTimeContactAnalysisAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisAttachmentSchema: Schema<RealTimeContactAnalysisAttachment> =
  s.object<RealTimeContactAnalysisAttachment>(
    {
      attachmentName: s.string(),
      contentType: s.optional(s.string()),
      attachmentId: s.string(),
      status: s.optional(s.lazy(() => statusRealTimeContactAnalysisAttachmentSchema)),
      _keysMap: {
        attachmentName: "AttachmentName",
        contentType: "ContentType",
        attachmentId: "AttachmentId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
