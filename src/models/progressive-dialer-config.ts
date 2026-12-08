import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProgressiveDialerConfig = {
  bandwidthAllocation: number;
  dialingCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const progressiveDialerConfigSchema: Schema<ProgressiveDialerConfig> =
  s.object<ProgressiveDialerConfig>(
    {
      bandwidthAllocation: s.float64(),
      dialingCapacity: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
