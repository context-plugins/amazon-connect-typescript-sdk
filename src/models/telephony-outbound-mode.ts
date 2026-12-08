import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { predictiveConfigSchema, type PredictiveConfig } from "./predictive-config.js";
import { previewConfigSchema, type PreviewConfig } from "./preview-config.js";
import { progressiveConfigSchema, type ProgressiveConfig } from "./progressive-config.js";

/** Exactly one member is set. */
export type TelephonyOutboundMode = {
  progressive?: ProgressiveConfig;
  predictive?: PredictiveConfig;
  agentless?: Record<string, unknown>;
  preview?: PreviewConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telephonyOutboundModeSchema: Schema<TelephonyOutboundMode> = s.object<TelephonyOutboundMode>(
  {
    progressive: s.optional(s.lazy(() => progressiveConfigSchema)),
    predictive: s.optional(s.lazy(() => predictiveConfigSchema)),
    agentless: s.optional(s.record(s.string(), s.unknown())),
    preview: s.optional(s.lazy(() => previewConfigSchema)),
  },
  { additionalProperties: s.json() },
);
