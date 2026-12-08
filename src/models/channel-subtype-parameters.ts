import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  emailChannelSubtypeParametersSchema,
  type EmailChannelSubtypeParameters,
} from "./email-channel-subtype-parameters.js";
import {
  smsChannelSubtypeParametersSchema,
  type SmsChannelSubtypeParameters,
} from "./sms-channel-subtype-parameters.js";
import {
  telephonyChannelSubtypeParametersSchema,
  type TelephonyChannelSubtypeParameters,
} from "./telephony-channel-subtype-parameters.js";
import {
  whatsAppChannelSubtypeParametersSchema,
  type WhatsAppChannelSubtypeParameters,
} from "./whats-app-channel-subtype-parameters.js";

/** Exactly one member is set. */
export type ChannelSubtypeParameters = {
  telephony?: TelephonyChannelSubtypeParameters;
  sms?: SmsChannelSubtypeParameters;
  email?: EmailChannelSubtypeParameters;
  whatsApp?: WhatsAppChannelSubtypeParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelSubtypeParametersSchema: Schema<ChannelSubtypeParameters> =
  s.object<ChannelSubtypeParameters>(
    {
      telephony: s.optional(s.lazy(() => telephonyChannelSubtypeParametersSchema)),
      sms: s.optional(s.lazy(() => smsChannelSubtypeParametersSchema)),
      email: s.optional(s.lazy(() => emailChannelSubtypeParametersSchema)),
      whatsApp: s.optional(s.lazy(() => whatsAppChannelSubtypeParametersSchema)),
    },
    { additionalProperties: s.json() },
  );
