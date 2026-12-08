import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { encryptionConfigSchema, type EncryptionConfig } from "./encryption-config.js";

export type KinesisVideoStreamConfig = {
  /** The prefix of the video stream. */
  prefix: string;
  /**
   * The number of hours data is retained in the stream. Kinesis Video Streams retains the data in a
   * data store that is associated with the stream. The default value is 0, indicating that the
   * stream does not persist data.
   */
  retentionPeriodHours: number;
  encryptionConfig: EncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisVideoStreamConfigSchema: Schema<KinesisVideoStreamConfig> =
  s.object<KinesisVideoStreamConfig>(
    {
      prefix: s.string(),
      retentionPeriodHours: s.int(),
      encryptionConfig: encryptionConfigSchema,
      _keysMap: {
        prefix: "Prefix",
        retentionPeriodHours: "RetentionPeriodHours",
        encryptionConfig: "EncryptionConfig",
      },
    },
    { additionalProperties: s.json() },
  );
