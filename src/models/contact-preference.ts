import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactTypeSchema, type ContactType } from "./contact-type.js";

export type ContactPreference = {
  /** A searchable, unique identifier of a customer profile. */
  keyName?: string;
  /** The key value used to look up profile based off the keyName. */
  keyValue?: string;
  /** The unique identifier of a customer profile. */
  profileId?: string;
  /** The contact type used for engagement. For example: HomePhoneNumber, PersonalEmailAddress. */
  contactType?: ContactType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactPreferenceSchema: Schema<ContactPreference> = s.object<ContactPreference>(
  {
    keyName: s.optional(s.string()),
    keyValue: s.optional(s.string()),
    profileId: s.optional(s.string()),
    contactType: s.optional(s.lazy(() => contactTypeSchema)),
    _keysMap: {
      keyName: "KeyName",
      keyValue: "KeyValue",
      profileId: "ProfileId",
      contactType: "ContactType",
    },
  },
  { additionalProperties: s.json() },
);
