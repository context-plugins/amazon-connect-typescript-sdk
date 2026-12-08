import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeoutConfig = {
  durationInSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeoutConfigSchema: Schema<TimeoutConfig> = s.object<TimeoutConfig>(
  {
    durationInSeconds: s.int(),
  },
  { additionalProperties: s.json() },
);
