import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDataConfig = {
  /**
   * The S3 location for the input manifest file that contains the list of individual enrollment or
   * registration job requests.
   */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDataConfigSchema: Schema<InputDataConfig> = s.object<InputDataConfig>(
  {
    s3Uri: s.string(),
    _keysMap: {
      s3Uri: "S3Uri",
    },
  },
  { additionalProperties: s.json() },
);
