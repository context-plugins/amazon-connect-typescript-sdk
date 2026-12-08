import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantCompleteAttachmentUploadRequest = {
  /** A list of unique identifiers for the attachments. */
  attachmentIds: string[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantCompleteAttachmentUploadRequestSchema: Schema<ParticipantCompleteAttachmentUploadRequest> =
  s.object<ParticipantCompleteAttachmentUploadRequest>(
    {
      attachmentIds: s.array(s.string()),
      clientToken: s.string(),
      _keysMap: {
        attachmentIds: "AttachmentIds",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
