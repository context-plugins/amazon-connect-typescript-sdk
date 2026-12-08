import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelPhoneNumberConfigSchema,
  type ChannelPhoneNumberConfig,
} from "./channel-phone-number-config.js";
import {
  phoneTypePhoneNumberConfigSchema,
  type PhoneTypePhoneNumberConfig,
} from "./phone-type-phone-number-config.js";

export type PhoneNumberConfigAmazonConnectServiceUsersApi = {
  /**
   * The channel for this phone number configuration. Only VOICE is supported for this data type.
   */
  channel: ChannelPhoneNumberConfig;
  /** The phone type. Valid values: SOFT_PHONE, DESK_PHONE. */
  phoneType: PhoneTypePhoneNumberConfig;
  /** The phone number for the user's desk phone. */
  phoneNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberConfigAmazonConnectServiceUsersApiSchema: Schema<PhoneNumberConfigAmazonConnectServiceUsersApi> =
  s.object<PhoneNumberConfigAmazonConnectServiceUsersApi>(
    {
      channel: channelPhoneNumberConfigSchema,
      phoneType: phoneTypePhoneNumberConfigSchema,
      phoneNumber: s.optional(s.string()),
      _keysMap: {
        channel: "Channel",
        phoneType: "PhoneType",
        phoneNumber: "PhoneNumber",
      },
    },
    { additionalProperties: s.json() },
  );
