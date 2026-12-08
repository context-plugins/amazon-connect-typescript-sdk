import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelPhoneNumberConfigSchema,
  type ChannelPhoneNumberConfig,
} from "./channel-phone-number-config.js";
import { phoneTypeSchema, type PhoneType } from "./phone-type.js";

export type PhoneNumberConfig = {
  /**
   * The channel for this phone number configuration. Only VOICE is supported for this data type.
   */
  channel: ChannelPhoneNumberConfig;
  /** The phone type. Valid values: SOFT_PHONE, DESK_PHONE. */
  phoneType: PhoneType;
  /** The phone number for the user's desk phone. */
  phoneNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberConfigSchema: Schema<PhoneNumberConfig> = s.object<PhoneNumberConfig>(
  {
    channel: channelPhoneNumberConfigSchema,
    phoneType: phoneTypeSchema,
    phoneNumber: s.optional(s.string()),
    _keysMap: {
      channel: "Channel",
      phoneType: "PhoneType",
      phoneNumber: "PhoneNumber",
    },
  },
  { additionalProperties: s.json() },
);
