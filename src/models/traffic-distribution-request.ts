import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentConfigSchema, type AgentConfig } from "./agent-config.js";
import { signInConfigSchema, type SignInConfig } from "./sign-in-config.js";
import { telephonyConfigSchema, type TelephonyConfig } from "./telephony-config.js";

export type TrafficDistributionRequest = {
  telephonyConfig?: TelephonyConfig;
  signInConfig?: SignInConfig;
  agentConfig?: AgentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trafficDistributionRequestSchema: Schema<TrafficDistributionRequest> =
  s.object<TrafficDistributionRequest>(
    {
      telephonyConfig: s.optional(s.lazy(() => telephonyConfigSchema)),
      signInConfig: s.optional(s.lazy(() => signInConfigSchema)),
      agentConfig: s.optional(s.lazy(() => agentConfigSchema)),
      _keysMap: {
        telephonyConfig: "TelephonyConfig",
        signInConfig: "SignInConfig",
        agentConfig: "AgentConfig",
      },
    },
    { additionalProperties: s.json() },
  );
