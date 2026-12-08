import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dialerConfigSchema, type DialerConfig } from "./dialer-config.js";
import { outboundCallConfigSchema, type OutboundCallConfig } from "./outbound-call-config.js";

export type ConnectCampaignsCampaign = {
  id: string;
  arn: string;
  name: string;
  connectInstanceId: string;
  /** Exactly one member is set. */
  dialerConfig: DialerConfig;
  outboundCallConfig: OutboundCallConfig;
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsCampaignSchema: Schema<ConnectCampaignsCampaign> =
  s.object<ConnectCampaignsCampaign>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.string(),
      connectInstanceId: s.string(),
      dialerConfig: dialerConfigSchema,
      outboundCallConfig: outboundCallConfigSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
