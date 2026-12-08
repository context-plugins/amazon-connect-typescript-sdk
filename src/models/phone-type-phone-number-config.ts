import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The phone type. Valid values: SOFT_PHONE, DESK_PHONE. */
export const PhoneTypePhoneNumberConfig = {
  SoftPhone: "SOFT_PHONE",
  DeskPhone: "DESK_PHONE",
} as const;
export type PhoneTypePhoneNumberConfig =
  | (typeof PhoneTypePhoneNumberConfig)[keyof typeof PhoneTypePhoneNumberConfig]
  | (string & {});

export const phoneTypePhoneNumberConfigSchema: EnumSchema<PhoneTypePhoneNumberConfig> =
  s.enumOf<PhoneTypePhoneNumberConfig>(PhoneTypePhoneNumberConfig);
