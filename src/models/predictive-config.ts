import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pacingStrategySchema, type PacingStrategy } from "./pacing-strategy.js";

export type PredictiveConfig = {
  bandwidthAllocation: number;
  /** Pacing strategies the dialer enforces simultaneously. */
  pacingStrategies?: PacingStrategy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const predictiveConfigSchema: Schema<PredictiveConfig> = s.object<PredictiveConfig>(
  {
    bandwidthAllocation: s.float64(),
    pacingStrategies: s.optional(s.array(s.lazy(() => pacingStrategySchema))),
  },
  { additionalProperties: s.json() },
);
