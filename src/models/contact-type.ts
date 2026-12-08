import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The contact type used for engagement. For example: HomePhoneNumber, PersonalEmailAddress. */
export const ContactType = {
  PhoneNumber: "PhoneNumber",
  MobilePhoneNumber: "MobilePhoneNumber",
  HomePhoneNumber: "HomePhoneNumber",
  BusinessPhoneNumber: "BusinessPhoneNumber",
  EmailAddress: "EmailAddress",
  PersonalEmailAddress: "PersonalEmailAddress",
  BusinessEmailAddress: "BusinessEmailAddress",
} as const;
export type ContactType = (typeof ContactType)[keyof typeof ContactType] | (string & {});

export const contactTypeSchema: EnumSchema<ContactType> = s.enumOf<ContactType>(ContactType);
