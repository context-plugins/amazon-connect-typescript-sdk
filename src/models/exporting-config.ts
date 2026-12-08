import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3ExportingConfigSchema, type S3ExportingConfig } from "./s3-exporting-config.js";

export type ExportingConfig = {
  s3Exporting?: S3ExportingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportingConfigSchema: Schema<ExportingConfig> = s.object<ExportingConfig>(
  {
    s3Exporting: s.optional(s.lazy(() => s3ExportingConfigSchema)),
    _keysMap: {
      s3Exporting: "S3Exporting",
    },
  },
  { additionalProperties: s.json() },
);
