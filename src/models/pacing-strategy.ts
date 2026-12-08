import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  abandonmentRatePacingConfigSchema,
  type AbandonmentRatePacingConfig,
} from "./abandonment-rate-pacing-config.js";

/** Exactly one member is set. */
export type PacingStrategy = {
  abandonmentRate?: AbandonmentRatePacingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pacingStrategySchema: Schema<PacingStrategy> = s.object<PacingStrategy>(
  {
    abandonmentRate: s.optional(s.lazy(() => abandonmentRatePacingConfigSchema)),
  },
  { additionalProperties: s.json() },
);
