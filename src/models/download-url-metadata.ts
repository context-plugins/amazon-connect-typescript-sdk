import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DownloadUrlMetadata = {
  /** A pre-signed URL that should be used to download the attached file. */
  url?: string;
  /**
   * The expiration time of the URL in ISO timestamp. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  urlExpiry?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downloadUrlMetadataSchema: Schema<DownloadUrlMetadata> = s.object<DownloadUrlMetadata>(
  {
    url: s.optional(s.string()),
    urlExpiry: s.optional(s.string()),
    _keysMap: {
      url: "Url",
      urlExpiry: "UrlExpiry",
    },
  },
  { additionalProperties: s.json() },
);
