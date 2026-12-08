import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberCountryCodeSchema, type PhoneNumberCountryCode } from "./phone-number-country-code.js";
import { phoneNumberTypeSchema, type PhoneNumberType } from "./phone-number-type.js";

export type AvailableNumberSummary = {
  /**
   * The phone number. Phone numbers are formatted [+] [country code] [subscriber number including
   * area code].
   */
  phoneNumber?: string;
  /** The ISO country code. */
  phoneNumberCountryCode?: PhoneNumberCountryCode;
  /** The type of phone number. */
  phoneNumberType?: PhoneNumberType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availableNumberSummarySchema: Schema<AvailableNumberSummary> = s.object<AvailableNumberSummary>(
  {
    phoneNumber: s.optional(s.string()),
    phoneNumberCountryCode: s.optional(s.lazy(() => phoneNumberCountryCodeSchema)),
    phoneNumberType: s.optional(s.lazy(() => phoneNumberTypeSchema)),
    _keysMap: {
      phoneNumber: "PhoneNumber",
      phoneNumberCountryCode: "PhoneNumberCountryCode",
      phoneNumberType: "PhoneNumberType",
    },
  },
  { additionalProperties: s.json() },
);
