import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProgressiveConfig = {
  bandwidthAllocation: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const progressiveConfigSchema: Schema<ProgressiveConfig> = s.object<ProgressiveConfig>(
  {
    bandwidthAllocation: s.float64(),
  },
  { additionalProperties: s.json() },
);
