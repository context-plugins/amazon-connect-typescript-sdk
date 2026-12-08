import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeoutConfigSchema, type TimeoutConfig } from "./timeout-config.js";

export type PreviewConfig = {
  bandwidthAllocation: number;
  timeoutConfig: TimeoutConfig;
  agentActions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const previewConfigSchema: Schema<PreviewConfig> = s.object<PreviewConfig>(
  {
    bandwidthAllocation: s.float64(),
    timeoutConfig: timeoutConfigSchema,
    agentActions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
