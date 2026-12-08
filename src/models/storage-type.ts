import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Where the recording/transcript is stored. */
export const StorageType = {
  S3: "S3",
  KinesisVideoStream: "KINESIS_VIDEO_STREAM",
  KinesisStream: "KINESIS_STREAM",
  KinesisFirehose: "KINESIS_FIREHOSE",
} as const;
export type StorageType = (typeof StorageType)[keyof typeof StorageType] | (string & {});

export const storageTypeSchema: EnumSchema<StorageType> = s.enumOf<StorageType>(StorageType);
