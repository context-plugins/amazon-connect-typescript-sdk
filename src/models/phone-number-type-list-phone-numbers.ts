import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PhoneNumberTypeListPhoneNumbers = {
  TollFree: "TOLL_FREE",
  Did: "DID",
  Uifn: "UIFN",
  Shared: "SHARED",
  ThirdPartyTf: "THIRD_PARTY_TF",
  ThirdPartyDid: "THIRD_PARTY_DID",
  ShortCode: "SHORT_CODE",
} as const;
export type PhoneNumberTypeListPhoneNumbers =
  | (typeof PhoneNumberTypeListPhoneNumbers)[keyof typeof PhoneNumberTypeListPhoneNumbers]
  | (string & {});

export const phoneNumberTypeListPhoneNumbersSchema: EnumSchema<PhoneNumberTypeListPhoneNumbers> =
  s.enumOf<PhoneNumberTypeListPhoneNumbers>(PhoneNumberTypeListPhoneNumbers);
