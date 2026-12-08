import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldSourceProfileIds = {
  /** A unique identifier for the account number field to be merged. */
  accountNumber?: string;
  /** A unique identifier for the additional information field to be merged. */
  additionalInformation?: string;
  /** A unique identifier for the party type field to be merged. */
  partyType?: string;
  /** A unique identifier for the business name field to be merged. */
  businessName?: string;
  /** A unique identifier for the first name field to be merged. */
  firstName?: string;
  /** A unique identifier for the middle name field to be merged. */
  middleName?: string;
  /** A unique identifier for the last name field to be merged. */
  lastName?: string;
  /** A unique identifier for the birthdate field to be merged. */
  birthDate?: string;
  /** A unique identifier for the gender field to be merged. */
  gender?: string;
  /** A unique identifier for the phone number field to be merged. */
  phoneNumber?: string;
  /** A unique identifier for the mobile phone number field to be merged. */
  mobilePhoneNumber?: string;
  /** A unique identifier for the home phone number field to be merged. */
  homePhoneNumber?: string;
  /** A unique identifier for the business phone number field to be merged. */
  businessPhoneNumber?: string;
  /** A unique identifier for the email address field to be merged. */
  emailAddress?: string;
  /** A unique identifier for the personal email address field to be merged. */
  personalEmailAddress?: string;
  /** A unique identifier for the party type field to be merged. */
  businessEmailAddress?: string;
  /** A unique identifier for the party type field to be merged. */
  address?: string;
  /** A unique identifier for the shipping address field to be merged. */
  shippingAddress?: string;
  /** A unique identifier for the mailing address field to be merged. */
  mailingAddress?: string;
  /** A unique identifier for the billing type field to be merged. */
  billingAddress?: string;
  /** A unique identifier for the attributes field to be merged. */
  attributes?: Record<string, string>;
  /** A unique identifier for the profile type field to be merged. */
  profileType?: string;
  /** A unique identifier for the engagement preferences field to be merged. */
  engagementPreferences?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldSourceProfileIdsSchema: Schema<FieldSourceProfileIds> = s.object<FieldSourceProfileIds>(
  {
    accountNumber: s.optional(s.string()),
    additionalInformation: s.optional(s.string()),
    partyType: s.optional(s.string()),
    businessName: s.optional(s.string()),
    firstName: s.optional(s.string()),
    middleName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    birthDate: s.optional(s.string()),
    gender: s.optional(s.string()),
    phoneNumber: s.optional(s.string()),
    mobilePhoneNumber: s.optional(s.string()),
    homePhoneNumber: s.optional(s.string()),
    businessPhoneNumber: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    personalEmailAddress: s.optional(s.string()),
    businessEmailAddress: s.optional(s.string()),
    address: s.optional(s.string()),
    shippingAddress: s.optional(s.string()),
    mailingAddress: s.optional(s.string()),
    billingAddress: s.optional(s.string()),
    attributes: s.optional(s.record(s.string(), s.string())),
    profileType: s.optional(s.string()),
    engagementPreferences: s.optional(s.string()),
    _keysMap: {
      accountNumber: "AccountNumber",
      additionalInformation: "AdditionalInformation",
      partyType: "PartyType",
      businessName: "BusinessName",
      firstName: "FirstName",
      middleName: "MiddleName",
      lastName: "LastName",
      birthDate: "BirthDate",
      gender: "Gender",
      phoneNumber: "PhoneNumber",
      mobilePhoneNumber: "MobilePhoneNumber",
      homePhoneNumber: "HomePhoneNumber",
      businessPhoneNumber: "BusinessPhoneNumber",
      emailAddress: "EmailAddress",
      personalEmailAddress: "PersonalEmailAddress",
      businessEmailAddress: "BusinessEmailAddress",
      address: "Address",
      shippingAddress: "ShippingAddress",
      mailingAddress: "MailingAddress",
      billingAddress: "BillingAddress",
      attributes: "Attributes",
      profileType: "ProfileType",
      engagementPreferences: "EngagementPreferences",
    },
  },
  { additionalProperties: s.json() },
);
