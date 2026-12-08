import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engagementPreferencesSchema, type EngagementPreferences } from "./engagement-preferences.js";
import { genderSchema, type Gender } from "./gender.js";
import { partyTypeSchema, type PartyType } from "./party-type.js";
import {
  profileTypeDomainsProfilesRequestSchema,
  type ProfileTypeDomainsProfilesRequest,
} from "./profile-type-domains-profiles-request.js";
import { updateAddressSchema, type UpdateAddress } from "./update-address.js";

export type DomainsProfilesRequestUpdateProfile = {
  /** The unique identifier of a customer profile. */
  profileId: string;
  /** Any additional information relevant to the customer’s profile. */
  additionalInformation?: string;
  /** An account number that you have assigned to the customer. */
  accountNumber?: string;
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
   * The customer’s phone number, which has not been specified as a mobile, home, or business
   * number.
   */
  phoneNumber?: string;
  /** The customer’s mobile phone number. */
  mobilePhoneNumber?: string;
  /** The customer’s home phone number. */
  homePhoneNumber?: string;
  /** The customer’s business phone number. */
  businessPhoneNumber?: string;
  /**
   * The customer’s email address, which has not been specified as a personal or business address.
   */
  emailAddress?: string;
  /** The customer’s personal email address. */
  personalEmailAddress?: string;
  /** The customer’s business email address. */
  businessEmailAddress?: string;
  address?: UpdateAddress;
  shippingAddress?: UpdateAddress;
  mailingAddress?: UpdateAddress;
  billingAddress?: UpdateAddress;
  /** A key value pair of attributes of a customer profile. */
  attributes?: Record<string, string>;
  /** An alternative to PartyType which accepts any string as input. */
  partyTypeString?: string;
  /** An alternative to Gender which accepts any string as input. */
  genderString?: string;
  /** Determines the type of the profile. */
  profileType?: ProfileTypeDomainsProfilesRequest;
  engagementPreferences?: EngagementPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesRequestUpdateProfileSchema: Schema<DomainsProfilesRequestUpdateProfile> =
  s.object<DomainsProfilesRequestUpdateProfile>(
    {
      profileId: s.string(),
      additionalInformation: s.optional(s.string()),
      accountNumber: s.optional(s.string()),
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
      address: s.optional(s.lazy(() => updateAddressSchema)),
      shippingAddress: s.optional(s.lazy(() => updateAddressSchema)),
      mailingAddress: s.optional(s.lazy(() => updateAddressSchema)),
      billingAddress: s.optional(s.lazy(() => updateAddressSchema)),
      attributes: s.optional(s.record(s.string(), s.string())),
      partyTypeString: s.optional(s.string()),
      genderString: s.optional(s.string()),
      profileType: s.optional(s.lazy(() => profileTypeDomainsProfilesRequestSchema)),
      engagementPreferences: s.optional(s.lazy(() => engagementPreferencesSchema)),
      _keysMap: {
        profileId: "ProfileId",
        additionalInformation: "AdditionalInformation",
        accountNumber: "AccountNumber",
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
        partyTypeString: "PartyTypeString",
        genderString: "GenderString",
        profileType: "ProfileType",
        engagementPreferences: "EngagementPreferences",
      },
    },
    { additionalProperties: s.json() },
  );
