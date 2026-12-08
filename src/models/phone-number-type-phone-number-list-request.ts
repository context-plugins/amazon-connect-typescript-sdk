import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PhoneNumberTypePhoneNumberListRequest = {
  TollFree: "TOLL_FREE",
  Did: "DID",
  Uifn: "UIFN",
  Shared: "SHARED",
  ThirdPartyTf: "THIRD_PARTY_TF",
  ThirdPartyDid: "THIRD_PARTY_DID",
  ShortCode: "SHORT_CODE",
} as const;
export type PhoneNumberTypePhoneNumberListRequest =
  | (typeof PhoneNumberTypePhoneNumberListRequest)[keyof typeof PhoneNumberTypePhoneNumberListRequest]
  | (string & {});

export const phoneNumberTypePhoneNumberListRequestSchema: EnumSchema<PhoneNumberTypePhoneNumberListRequest> =
  s.enumOf<PhoneNumberTypePhoneNumberListRequest>(PhoneNumberTypePhoneNumberListRequest);
