import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExternalUrlConfig = {
  /** The URL to access the application. */
  accessUrl: string;
  /** Additional URLs to allow list if different than the access URL. */
  approvedOrigins?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalUrlConfigSchema: Schema<ExternalUrlConfig> = s.object<ExternalUrlConfig>(
  {
    accessUrl: s.string(),
    approvedOrigins: s.optional(s.array(s.string())),
    _keysMap: {
      accessUrl: "AccessUrl",
      approvedOrigins: "ApprovedOrigins",
    },
  },
  { additionalProperties: s.json() },
);
