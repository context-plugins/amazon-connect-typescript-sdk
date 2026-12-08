import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentlessDialerConfigSchema, type AgentlessDialerConfig } from "./agentless-dialer-config.js";
import { predictiveDialerConfigSchema, type PredictiveDialerConfig } from "./predictive-dialer-config.js";
import { progressiveDialerConfigSchema, type ProgressiveDialerConfig } from "./progressive-dialer-config.js";

/** Exactly one member is set. */
export type DialerConfig = {
  progressiveDialerConfig?: ProgressiveDialerConfig;
  predictiveDialerConfig?: PredictiveDialerConfig;
  agentlessDialerConfig?: AgentlessDialerConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dialerConfigSchema: Schema<DialerConfig> = s.object<DialerConfig>(
  {
    progressiveDialerConfig: s.optional(s.lazy(() => progressiveDialerConfigSchema)),
    predictiveDialerConfig: s.optional(s.lazy(() => predictiveDialerConfigSchema)),
    agentlessDialerConfig: s.optional(s.lazy(() => agentlessDialerConfigSchema)),
  },
  { additionalProperties: s.json() },
);
