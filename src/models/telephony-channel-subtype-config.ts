import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { telephonyOutboundConfigSchema, type TelephonyOutboundConfig } from "./telephony-outbound-config.js";
import { telephonyOutboundModeSchema, type TelephonyOutboundMode } from "./telephony-outbound-mode.js";

export type TelephonyChannelSubtypeConfig = {
  capacity?: number;
  connectQueueId?: string;
  /** Exactly one member is set. */
  outboundMode: TelephonyOutboundMode;
  defaultOutboundConfig: TelephonyOutboundConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telephonyChannelSubtypeConfigSchema: Schema<TelephonyChannelSubtypeConfig> =
  s.object<TelephonyChannelSubtypeConfig>(
    {
      capacity: s.optional(s.float64()),
      connectQueueId: s.optional(s.string()),
      outboundMode: telephonyOutboundModeSchema,
      defaultOutboundConfig: telephonyOutboundConfigSchema,
    },
    { additionalProperties: s.json() },
  );
