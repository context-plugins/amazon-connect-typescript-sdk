import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetAttachmentResponse = {
  /**
   * This is the pre-signed URL that can be used for uploading the file to Amazon S3 when used in
   * response to StartAttachmentUpload.
   */
  url?: string;
  /**
   * The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  urlExpiry?: string;
  /** The size of the attachment in bytes. */
  attachmentSizeInBytes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAttachmentResponseSchema: Schema<GetAttachmentResponse> = s.object<GetAttachmentResponse>(
  {
    url: s.optional(s.string()),
    urlExpiry: s.optional(s.string()),
    attachmentSizeInBytes: s.int(),
    _keysMap: {
      url: "Url",
      urlExpiry: "UrlExpiry",
      attachmentSizeInBytes: "AttachmentSizeInBytes",
    },
  },
  { additionalProperties: s.json() },
);
