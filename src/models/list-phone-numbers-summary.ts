import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { phoneNumberCountryCodeSchema, type PhoneNumberCountryCode } from "./phone-number-country-code.js";
import { phoneNumberTypeSchema, type PhoneNumberType } from "./phone-number-type.js";

export type ListPhoneNumbersSummary = {
  /** A unique identifier for the phone number. */
  phoneNumberId?: string;
  /** The Amazon Resource Name (ARN) of the phone number. */
  phoneNumberArn?: string;
  /**
   * The phone number. Phone numbers are formatted [+] [country code] [subscriber number including
   * area code].
   */
  phoneNumber?: string;
  /** The ISO country code. */
  phoneNumberCountryCode?: PhoneNumberCountryCode;
  /** The type of phone number. */
  phoneNumberType?: PhoneNumberType;
  /**
   * The Amazon Resource Name (ARN) for Connect Customer instances or traffic distribution groups
   * that phone number inbound traffic is routed through.
   */
  targetArn?: string;
  /**
   * The identifier of the Connect Customer instance that phone numbers are claimed to. You can find
   * the instance ID in the Amazon Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The description of the phone number. */
  phoneNumberDescription?: string;
  /**
   * The claimed phone number ARN that was previously imported from the external service, such as
   * Amazon Web Services End User Messaging. If it is from Amazon Web Services End User Messaging,
   * it looks like the ARN of the phone number that was imported from Amazon Web Services End User
   * Messaging.
   */
  sourcePhoneNumberArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPhoneNumbersSummarySchema: Schema<ListPhoneNumbersSummary> =
  s.object<ListPhoneNumbersSummary>(
    {
      phoneNumberId: s.optional(s.string()),
      phoneNumberArn: s.optional(s.string()),
      phoneNumber: s.optional(s.string()),
      phoneNumberCountryCode: s.optional(s.lazy(() => phoneNumberCountryCodeSchema)),
      phoneNumberType: s.optional(s.lazy(() => phoneNumberTypeSchema)),
      targetArn: s.optional(s.string()),
      instanceId: s.optional(s.string()),
      phoneNumberDescription: s.optional(s.string()),
      sourcePhoneNumberArn: s.optional(s.string()),
      _keysMap: {
        phoneNumberId: "PhoneNumberId",
        phoneNumberArn: "PhoneNumberArn",
        phoneNumber: "PhoneNumber",
        phoneNumberCountryCode: "PhoneNumberCountryCode",
        phoneNumberType: "PhoneNumberType",
        targetArn: "TargetArn",
        instanceId: "InstanceId",
        phoneNumberDescription: "PhoneNumberDescription",
        sourcePhoneNumberArn: "SourcePhoneNumberArn",
      },
    },
    { additionalProperties: s.json() },
  );
