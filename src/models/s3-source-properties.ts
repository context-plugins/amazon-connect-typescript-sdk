import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3SourceProperties = {
  /** The Amazon S3 bucket name where the source files are stored. */
  bucketName: string;
  /** The object key for the Amazon S3 bucket in which the source files are stored. */
  bucketPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3SourcePropertiesSchema: Schema<S3SourceProperties> = s.object<S3SourceProperties>(
  {
    bucketName: s.string(),
    bucketPrefix: s.optional(s.string()),
    _keysMap: {
      bucketName: "BucketName",
      bucketPrefix: "BucketPrefix",
    },
  },
  { additionalProperties: s.json() },
);
