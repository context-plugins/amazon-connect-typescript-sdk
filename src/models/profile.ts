import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { engagementPreferencesSchema, type EngagementPreferences } from "./engagement-preferences.js";
import { foundByKeyValueSchema, type FoundByKeyValue } from "./found-by-key-value.js";
import { genderSchema, type Gender } from "./gender.js";
import { partyTypeSchema, type PartyType } from "./party-type.js";
import { profileTypeSchema, type ProfileType } from "./profile-type.js";

export type Profile = {
  /** The unique identifier of a customer profile. */
  profileId?: string;
  /** An account number that you have assigned to the customer. */
  accountNumber?: string;
  /** Any additional information relevant to the customer’s profile. */
  additionalInformation?: string;
  /** The type of profile used to describe the customer. */
  partyType?: PartyType;
  /** The name of the customer’s business. */
  businessName?: string;
  /** The customer’s first name. */
  firstName?: string;
  /** The customer’s middle name. */
  middleName?: string;
  /** The customer’s last name. */
  lastName?: string;
  /** The customer’s birth date. */
  birthDate?: string;
  /** The gender with which the customer identifies. */
  gender?: Gender;
  /**
   * The customer's phone number, which has not been specified as a mobile, home, or business
   * number.
   */
  phoneNumber?: string;
  /** The customer’s mobile phone number. */
  mobilePhoneNumber?: string;
  /** The customer’s home phone number. */
  homePhoneNumber?: string;
  /** The customer’s home phone number. */
  businessPhoneNumber?: string;
  /**
   * The customer’s email address, which has not been specified as a personal or business address.
   */
  emailAddress?: string;
  /** The customer’s personal email address. */
  personalEmailAddress?: string;
  /** The customer’s business email address. */
  businessEmailAddress?: string;
  address?: Address;
  shippingAddress?: Address;
  mailingAddress?: Address;
  billingAddress?: Address;
  /** A key value pair of attributes of a customer profile. */
  attributes?: Record<string, string>;
  /**
   * A list of items used to find a profile returned in a SearchProfiles response. An item is a
   * key-value(s) pair that matches an attribute in the profile. If the optional
   * AdditionalSearchKeys parameter was included in the SearchProfiles request, the FoundByItems
   * list should be interpreted based on the LogicalOperator used in the request: AND - The profile
   * included in the response matched all of the search keys specified in the request. The
   * FoundByItems will include all of the key-value(s) pairs that were specified in the request (as
   * this is a requirement of AND search logic). OR - The profile incl
   */
  foundByItems?: FoundByKeyValue[];
  /** An alternative to PartyType which accepts any string as input. */
  partyTypeString?: string;
  /** An alternative to Gender which accepts any string as input. */
  genderString?: string;
  /** The type of the profile. */
  profileType?: ProfileType;
  engagementPreferences?: EngagementPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileSchema: Schema<Profile> = s.object<Profile>(
  {
    profileId: s.optional(s.string()),
    accountNumber: s.optional(s.string()),
    additionalInformation: s.optional(s.string()),
    partyType: s.optional(s.lazy(() => partyTypeSchema)),
    businessName: s.optional(s.string()),
    firstName: s.optional(s.string()),
    middleName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    birthDate: s.optional(s.string()),
    gender: s.optional(s.lazy(() => genderSchema)),
    phoneNumber: s.optional(s.string()),
    mobilePhoneNumber: s.optional(s.string()),
    homePhoneNumber: s.optional(s.string()),
    businessPhoneNumber: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    personalEmailAddress: s.optional(s.string()),
    businessEmailAddress: s.optional(s.string()),
    address: s.optional(s.lazy(() => addressSchema)),
    shippingAddress: s.optional(s.lazy(() => addressSchema)),
    mailingAddress: s.optional(s.lazy(() => addressSchema)),
    billingAddress: s.optional(s.lazy(() => addressSchema)),
    attributes: s.optional(s.record(s.string(), s.string())),
    foundByItems: s.optional(s.array(s.lazy(() => foundByKeyValueSchema))),
    partyTypeString: s.optional(s.string()),
    genderString: s.optional(s.string()),
    profileType: s.optional(s.lazy(() => profileTypeSchema)),
    engagementPreferences: s.optional(s.lazy(() => engagementPreferencesSchema)),
    _keysMap: {
      profileId: "ProfileId",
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
      foundByItems: "FoundByItems",
      partyTypeString: "PartyTypeString",
      genderString: "GenderString",
      profileType: "ProfileType",
      engagementPreferences: "EngagementPreferences",
    },
  },
  { additionalProperties: s.json() },
);
