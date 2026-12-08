import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentFirstSchema, type AgentFirst } from "./agent-first.js";

export type OutboundStrategyConfig = {
  agentFirst?: AgentFirst;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundStrategyConfigSchema: Schema<OutboundStrategyConfig> = s.object<OutboundStrategyConfig>(
  {
    agentFirst: s.optional(s.lazy(() => agentFirstSchema)),
    _keysMap: {
      agentFirst: "AgentFirst",
    },
  },
  { additionalProperties: s.json() },
);
