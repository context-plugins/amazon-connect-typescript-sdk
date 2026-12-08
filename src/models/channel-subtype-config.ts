import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emailChannelSubtypeConfigSchema,
  type EmailChannelSubtypeConfig,
} from "./email-channel-subtype-config.js";
import { smsChannelSubtypeConfigSchema, type SmsChannelSubtypeConfig } from "./sms-channel-subtype-config.js";
import {
  telephonyChannelSubtypeConfigSchema,
  type TelephonyChannelSubtypeConfig,
} from "./telephony-channel-subtype-config.js";
import {
  whatsAppChannelSubtypeConfigSchema,
  type WhatsAppChannelSubtypeConfig,
} from "./whats-app-channel-subtype-config.js";

export type ChannelSubtypeConfig = {
  telephony?: TelephonyChannelSubtypeConfig;
  sms?: SmsChannelSubtypeConfig;
  email?: EmailChannelSubtypeConfig;
  whatsApp?: WhatsAppChannelSubtypeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSubtypeConfigSchema: Schema<ChannelSubtypeConfig> = s.object<ChannelSubtypeConfig>(
  {
    telephony: s.optional(s.lazy(() => telephonyChannelSubtypeConfigSchema)),
    sms: s.optional(s.lazy(() => smsChannelSubtypeConfigSchema)),
    email: s.optional(s.lazy(() => emailChannelSubtypeConfigSchema)),
    whatsApp: s.optional(s.lazy(() => whatsAppChannelSubtypeConfigSchema)),
  },
  { additionalProperties: s.json() },
);
