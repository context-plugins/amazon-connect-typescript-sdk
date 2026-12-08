import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentlessDialerConfig = {
  dialingCapacity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentlessDialerConfigSchema: Schema<AgentlessDialerConfig> = s.object<AgentlessDialerConfig>(
  {
    dialingCapacity: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
