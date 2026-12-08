import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantStartAttachmentUploadRequest = {
  /**
   * Describes the MIME file type of the attachment. For a list of supported file types, see Feature
   * specifications in the Amazon Connect Administrator Guide.
   */
  contentType: string;
  /** The size of the attachment in bytes. */
  attachmentSizeInBytes: number;
  /** A case-sensitive name of the attachment being uploaded. */
  attachmentName: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantStartAttachmentUploadRequestSchema: Schema<ParticipantStartAttachmentUploadRequest> =
  s.object<ParticipantStartAttachmentUploadRequest>(
    {
      contentType: s.string(),
      attachmentSizeInBytes: s.int(),
      attachmentName: s.string(),
      clientToken: s.string(),
      _keysMap: {
        contentType: "ContentType",
        attachmentSizeInBytes: "AttachmentSizeInBytes",
        attachmentName: "AttachmentName",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
