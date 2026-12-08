import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AfterContactWorkConfig = {
  /**
   * The ACW timeout duration in seconds. Minimum: 1 second. Maximum: 2,000,000 seconds (24 days).
   * Enter 0 for indefinite ACW time.
   */
  afterContactWorkTimeLimit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const afterContactWorkConfigSchema: Schema<AfterContactWorkConfig> = s.object<AfterContactWorkConfig>(
  {
    afterContactWorkTimeLimit: s.optional(s.int()),
    _keysMap: {
      afterContactWorkTimeLimit: "AfterContactWorkTimeLimit",
    },
  },
  { additionalProperties: s.json() },
);
