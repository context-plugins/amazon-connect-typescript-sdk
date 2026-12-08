import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressDimensionSchema, type AddressDimension } from "./address-dimension.js";
import { attributeDimensionSchema, type AttributeDimension } from "./attribute-dimension.js";
import { dateDimensionSchema, type DateDimension } from "./date-dimension.js";
import {
  extraLengthValueProfileDimensionSchema,
  type ExtraLengthValueProfileDimension,
} from "./extra-length-value-profile-dimension.js";
import { profileDimensionSchema, type ProfileDimension } from "./profile-dimension.js";
import { profileTypeDimensionSchema, type ProfileTypeDimension } from "./profile-type-dimension.js";

export type ProfileAttributes = {
  accountNumber?: ProfileDimension;
  additionalInformation?: ExtraLengthValueProfileDimension;
  firstName?: ProfileDimension;
  lastName?: ProfileDimension;
  middleName?: ProfileDimension;
  genderString?: ProfileDimension;
  partyTypeString?: ProfileDimension;
  birthDate?: DateDimension;
  phoneNumber?: ProfileDimension;
  businessName?: ProfileDimension;
  businessPhoneNumber?: ProfileDimension;
  homePhoneNumber?: ProfileDimension;
  mobilePhoneNumber?: ProfileDimension;
  emailAddress?: ProfileDimension;
  personalEmailAddress?: ProfileDimension;
  businessEmailAddress?: ProfileDimension;
  address?: AddressDimension;
  shippingAddress?: AddressDimension;
  mailingAddress?: AddressDimension;
  billingAddress?: AddressDimension;
  /** A field to describe values to segment on within attributes. */
  attributes?: Record<string, AttributeDimension>;
  profileType?: ProfileTypeDimension;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileAttributesSchema: Schema<ProfileAttributes> = s.object<ProfileAttributes>(
  {
    accountNumber: s.optional(s.lazy(() => profileDimensionSchema)),
    additionalInformation: s.optional(s.lazy(() => extraLengthValueProfileDimensionSchema)),
    firstName: s.optional(s.lazy(() => profileDimensionSchema)),
    lastName: s.optional(s.lazy(() => profileDimensionSchema)),
    middleName: s.optional(s.lazy(() => profileDimensionSchema)),
    genderString: s.optional(s.lazy(() => profileDimensionSchema)),
    partyTypeString: s.optional(s.lazy(() => profileDimensionSchema)),
    birthDate: s.optional(s.lazy(() => dateDimensionSchema)),
    phoneNumber: s.optional(s.lazy(() => profileDimensionSchema)),
    businessName: s.optional(s.lazy(() => profileDimensionSchema)),
    businessPhoneNumber: s.optional(s.lazy(() => profileDimensionSchema)),
    homePhoneNumber: s.optional(s.lazy(() => profileDimensionSchema)),
    mobilePhoneNumber: s.optional(s.lazy(() => profileDimensionSchema)),
    emailAddress: s.optional(s.lazy(() => profileDimensionSchema)),
    personalEmailAddress: s.optional(s.lazy(() => profileDimensionSchema)),
    businessEmailAddress: s.optional(s.lazy(() => profileDimensionSchema)),
    address: s.optional(s.lazy(() => addressDimensionSchema)),
    shippingAddress: s.optional(s.lazy(() => addressDimensionSchema)),
    mailingAddress: s.optional(s.lazy(() => addressDimensionSchema)),
    billingAddress: s.optional(s.lazy(() => addressDimensionSchema)),
    attributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeDimensionSchema),
      ),
    ),
    profileType: s.optional(s.lazy(() => profileTypeDimensionSchema)),
    _keysMap: {
      accountNumber: "AccountNumber",
      additionalInformation: "AdditionalInformation",
      firstName: "FirstName",
      lastName: "LastName",
      middleName: "MiddleName",
      genderString: "GenderString",
      partyTypeString: "PartyTypeString",
      birthDate: "BirthDate",
      phoneNumber: "PhoneNumber",
      businessName: "BusinessName",
      businessPhoneNumber: "BusinessPhoneNumber",
      homePhoneNumber: "HomePhoneNumber",
      mobilePhoneNumber: "MobilePhoneNumber",
      emailAddress: "EmailAddress",
      personalEmailAddress: "PersonalEmailAddress",
      businessEmailAddress: "BusinessEmailAddress",
      address: "Address",
      shippingAddress: "ShippingAddress",
      mailingAddress: "MailingAddress",
      billingAddress: "BillingAddress",
      attributes: "Attributes",
      profileType: "ProfileType",
    },
  },
  { additionalProperties: s.json() },
);
