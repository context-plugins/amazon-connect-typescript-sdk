import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3ExportingConfig = {
  /** The name of the S3 bucket where Identity Resolution Jobs write result files. */
  s3BucketName: string;
  /** The S3 key name of the location where Identity Resolution Jobs write result files. */
  s3KeyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ExportingConfigSchema: Schema<S3ExportingConfig> = s.object<S3ExportingConfig>(
  {
    s3BucketName: s.string(),
    s3KeyName: s.optional(s.string()),
    _keysMap: {
      s3BucketName: "S3BucketName",
      s3KeyName: "S3KeyName",
    },
  },
  { additionalProperties: s.json() },
);
