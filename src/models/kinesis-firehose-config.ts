import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisFirehoseConfig = {
  /** The Amazon Resource Name (ARN) of the delivery stream. */
  firehoseArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisFirehoseConfigSchema: Schema<KinesisFirehoseConfig> = s.object<KinesisFirehoseConfig>(
  {
    firehoseArn: s.string(),
    _keysMap: {
      firehoseArn: "FirehoseArn",
    },
  },
  { additionalProperties: s.json() },
);
