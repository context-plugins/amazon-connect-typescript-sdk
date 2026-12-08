import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of phone number. */
export const PhoneNumberType = {
  TollFree: "TOLL_FREE",
  Did: "DID",
  Uifn: "UIFN",
  Shared: "SHARED",
  ThirdPartyTf: "THIRD_PARTY_TF",
  ThirdPartyDid: "THIRD_PARTY_DID",
  ShortCode: "SHORT_CODE",
} as const;
export type PhoneNumberType = (typeof PhoneNumberType)[keyof typeof PhoneNumberType] | (string & {});

export const phoneNumberTypeSchema: EnumSchema<PhoneNumberType> = s.enumOf<PhoneNumberType>(PhoneNumberType);
