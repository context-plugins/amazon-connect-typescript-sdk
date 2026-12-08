import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A valid storage type. */
export const StorageTypeAmazonConnectServiceOperationsApi = {
  S3: "S3",
  KinesisVideoStream: "KINESIS_VIDEO_STREAM",
  KinesisStream: "KINESIS_STREAM",
  KinesisFirehose: "KINESIS_FIREHOSE",
} as const;
export type StorageTypeAmazonConnectServiceOperationsApi =
  | (typeof StorageTypeAmazonConnectServiceOperationsApi)[keyof typeof StorageTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const storageTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<StorageTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<StorageTypeAmazonConnectServiceOperationsApi>(StorageTypeAmazonConnectServiceOperationsApi);
