import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UploadMetadata = {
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
  /** The headers to be provided while uploading the file to the URL. */
  headersToInclude?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadMetadataSchema: Schema<UploadMetadata> = s.object<UploadMetadata>(
  {
    url: s.optional(s.string()),
    urlExpiry: s.optional(s.string()),
    headersToInclude: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      url: "Url",
      urlExpiry: "UrlExpiry",
      headersToInclude: "HeadersToInclude",
    },
  },
  { additionalProperties: s.json() },
);
