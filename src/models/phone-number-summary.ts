import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberCountryCodeSchema, type PhoneNumberCountryCode } from "./phone-number-country-code.js";
import { phoneNumberTypeSchema, type PhoneNumberType } from "./phone-number-type.js";

export type PhoneNumberSummary = {
  /** The identifier of the phone number. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the phone number. */
  arn?: string;
  /** The phone number. */
  phoneNumber?: string;
  /** The type of phone number. */
  phoneNumberType?: PhoneNumberType;
  /** The ISO country code. */
  phoneNumberCountryCode?: PhoneNumberCountryCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberSummarySchema: Schema<PhoneNumberSummary> = s.object<PhoneNumberSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    phoneNumber: s.optional(s.string()),
    phoneNumberType: s.optional(s.lazy(() => phoneNumberTypeSchema)),
    phoneNumberCountryCode: s.optional(s.lazy(() => phoneNumberCountryCodeSchema)),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      phoneNumber: "PhoneNumber",
      phoneNumberType: "PhoneNumberType",
      phoneNumberCountryCode: "PhoneNumberCountryCode",
    },
  },
  { additionalProperties: s.json() },
);
