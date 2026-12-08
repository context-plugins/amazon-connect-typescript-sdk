import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentConfigSchema, type AgentConfig } from "./agent-config.js";
import { signInConfigSchema, type SignInConfig } from "./sign-in-config.js";
import { telephonyConfigSchema, type TelephonyConfig } from "./telephony-config.js";

export type GetTrafficDistributionResponse = {
  telephonyConfig?: TelephonyConfig;
  /**
   * The identifier of the traffic distribution group. This can be the ID or the ARN if the API is
   * being called in the Region where the traffic distribution group was created. The ARN must be
   * provided if the call is from the replicated Region.
   */
  id?: string;
  /** The Amazon Resource Name (ARN) of the traffic distribution group. */
  arn?: string;
  signInConfig?: SignInConfig;
  agentConfig?: AgentConfig;
  /**
   * The timestamp of the most recent failover for the traffic distribution group. This value is
   * updated each time UpdateTrafficDistribution is called to change the traffic distribution.
   */
  lastFailoverTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTrafficDistributionResponseSchema: Schema<GetTrafficDistributionResponse> =
  s.object<GetTrafficDistributionResponse>(
    {
      telephonyConfig: s.optional(s.lazy(() => telephonyConfigSchema)),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      signInConfig: s.optional(s.lazy(() => signInConfigSchema)),
      agentConfig: s.optional(s.lazy(() => agentConfigSchema)),
      lastFailoverTime: s.optional(s.dateTime()),
      _keysMap: {
        telephonyConfig: "TelephonyConfig",
        id: "Id",
        arn: "Arn",
        signInConfig: "SignInConfig",
        agentConfig: "AgentConfig",
        lastFailoverTime: "LastFailoverTime",
      },
    },
    { additionalProperties: s.json() },
  );
