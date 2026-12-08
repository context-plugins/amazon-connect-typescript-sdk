import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigSchema, type EncryptionConfig } from "./encryption-config.js";

export type S3Config = {
  /** The S3 bucket name. */
  bucketName: string;
  /** The S3 bucket prefix. */
  bucketPrefix: string;
  encryptionConfig?: EncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3ConfigSchema: Schema<S3Config> = s.object<S3Config>(
  {
    bucketName: s.string(),
    bucketPrefix: s.string(),
    encryptionConfig: s.optional(s.lazy(() => encryptionConfigSchema)),
    _keysMap: {
      bucketName: "BucketName",
      bucketPrefix: "BucketPrefix",
      encryptionConfig: "EncryptionConfig",
    },
  },
  { additionalProperties: s.json() },
);
