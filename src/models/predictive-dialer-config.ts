import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PredictiveDialerConfig = {
  bandwidthAllocation: number;
  dialingCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveDialerConfigSchema: Schema<PredictiveDialerConfig> = s.object<PredictiveDialerConfig>(
  {
    bandwidthAllocation: s.float64(),
    dialingCapacity: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
