import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { smsOutboundConfigSchema, type SmsOutboundConfig } from "./sms-outbound-config.js";
import { smsOutboundModeSchema, type SmsOutboundMode } from "./sms-outbound-mode.js";

export type SmsChannelSubtypeConfig = {
  capacity?: number;
  /** Exactly one member is set. */
  outboundMode: SmsOutboundMode;
  defaultOutboundConfig: SmsOutboundConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsChannelSubtypeConfigSchema: Schema<SmsChannelSubtypeConfig> =
  s.object<SmsChannelSubtypeConfig>(
    {
      capacity: s.optional(s.float64()),
      outboundMode: smsOutboundModeSchema,
      defaultOutboundConfig: smsOutboundConfigSchema,
    },
    { additionalProperties: s.json() },
  );
