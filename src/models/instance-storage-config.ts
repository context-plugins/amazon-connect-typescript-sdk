import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kinesisFirehoseConfigSchema, type KinesisFirehoseConfig } from "./kinesis-firehose-config.js";
import { kinesisStreamConfigSchema, type KinesisStreamConfig } from "./kinesis-stream-config.js";
import {
  kinesisVideoStreamConfigSchema,
  type KinesisVideoStreamConfig,
} from "./kinesis-video-stream-config.js";
import { s3ConfigSchema, type S3Config } from "./s3-config.js";
import {
  storageTypeAmazonConnectServiceOperationsApiSchema,
  type StorageTypeAmazonConnectServiceOperationsApi,
} from "./storage-type-amazon-connect-service-operations-api.js";

export type InstanceStorageConfig = {
  /**
   * The existing association identifier that uniquely identifies the resource type and storage
   * config for the given instance ID.
   */
  associationId?: string;
  /** A valid storage type. */
  storageType: StorageTypeAmazonConnectServiceOperationsApi;
  s3Config?: S3Config;
  kinesisVideoStreamConfig?: KinesisVideoStreamConfig;
  kinesisStreamConfig?: KinesisStreamConfig;
  kinesisFirehoseConfig?: KinesisFirehoseConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceStorageConfigSchema: Schema<InstanceStorageConfig> = s.object<InstanceStorageConfig>(
  {
    associationId: s.optional(s.string()),
    storageType: storageTypeAmazonConnectServiceOperationsApiSchema,
    s3Config: s.optional(s.lazy(() => s3ConfigSchema)),
    kinesisVideoStreamConfig: s.optional(s.lazy(() => kinesisVideoStreamConfigSchema)),
    kinesisStreamConfig: s.optional(s.lazy(() => kinesisStreamConfigSchema)),
    kinesisFirehoseConfig: s.optional(s.lazy(() => kinesisFirehoseConfigSchema)),
    _keysMap: {
      associationId: "AssociationId",
      storageType: "StorageType",
      s3Config: "S3Config",
      kinesisVideoStreamConfig: "KinesisVideoStreamConfig",
      kinesisStreamConfig: "KinesisStreamConfig",
      kinesisFirehoseConfig: "KinesisFirehoseConfig",
    },
  },
  { additionalProperties: s.json() },
);
