import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundStrategyConfigSchema, type OutboundStrategyConfig } from "./outbound-strategy-config.js";

export type OutboundStrategy = {
  /** Type of the outbound strategy. @default "AGENT_FIRST" */
  type?: "AGENT_FIRST";
  config?: OutboundStrategyConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundStrategySchema: Schema<OutboundStrategy> = s.object<OutboundStrategy>(
  {
    type: s.defaulted(s.literal("AGENT_FIRST"), "AGENT_FIRST"),
    config: s.optional(s.lazy(() => outboundStrategyConfigSchema)),
    _keysMap: {
      type: "Type",
      config: "Config",
    },
  },
  { additionalProperties: s.json() },
);
