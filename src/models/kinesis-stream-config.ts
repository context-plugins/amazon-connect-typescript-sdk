import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisStreamConfig = {
  /** The Amazon Resource Name (ARN) of the data stream. */
  streamArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisStreamConfigSchema: Schema<KinesisStreamConfig> = s.object<KinesisStreamConfig>(
  {
    streamArn: s.string(),
    _keysMap: {
      streamArn: "StreamArn",
    },
  },
  { additionalProperties: s.json() },
);
