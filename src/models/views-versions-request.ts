import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViewsVersionsRequest = {
  /** The description for the version being published. */
  versionDescription?: string;
  /** Indicates the checksum value of the latest published view content. */
  viewContentSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewsVersionsRequestSchema: Schema<ViewsVersionsRequest> = s.object<ViewsVersionsRequest>(
  {
    versionDescription: s.optional(s.string()),
    viewContentSha256: s.optional(s.string()),
    _keysMap: {
      versionDescription: "VersionDescription",
      viewContentSha256: "ViewContentSha256",
    },
  },
  { additionalProperties: s.json() },
);
