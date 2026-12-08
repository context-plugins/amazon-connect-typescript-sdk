import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The phone type. */
export const PhoneTypeUserPhoneConfig = {
  SoftPhone: "SOFT_PHONE",
  DeskPhone: "DESK_PHONE",
} as const;
export type PhoneTypeUserPhoneConfig =
  | (typeof PhoneTypeUserPhoneConfig)[keyof typeof PhoneTypeUserPhoneConfig]
  | (string & {});

export const phoneTypeUserPhoneConfigSchema: EnumSchema<PhoneTypeUserPhoneConfig> =
  s.enumOf<PhoneTypeUserPhoneConfig>(PhoneTypeUserPhoneConfig);
