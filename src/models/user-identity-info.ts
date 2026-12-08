import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdentityInfo = {
  /**
   * The first name. This is required if you are using Connect Customer or SAML for identity
   * management. Inputs must be in Unicode Normalization Form C (NFC). Text containing characters in
   * a non-NFC form (for example, decomposed characters or combining marks) are not accepted.
   */
  firstName?: string;
  /**
   * The last name. This is required if you are using Connect Customer or SAML for identity
   * management. Inputs must be in Unicode Normalization Form C (NFC). Text containing characters in
   * a non-NFC form (for example, decomposed characters or combining marks) are not accepted.
   */
  lastName?: string;
  /**
   * The email address. If you are using SAML for identity management and include this parameter, an
   * error is returned.
   */
  email?: string;
  /**
   * The user's secondary email address. If you provide a secondary email, the user receives email
   * notifications - other than password reset notifications - to this email address instead of to
   * their primary email address. Pattern:
   * (?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}
   */
  secondaryEmail?: string;
  /** The user's mobile number. */
  mobile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentityInfoSchema: Schema<UserIdentityInfo> = s.object<UserIdentityInfo>(
  {
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    email: s.optional(s.string()),
    secondaryEmail: s.optional(s.string()),
    mobile: s.optional(s.string()),
    _keysMap: {
      firstName: "FirstName",
      lastName: "LastName",
      email: "Email",
      secondaryEmail: "SecondaryEmail",
      mobile: "Mobile",
    },
  },
  { additionalProperties: s.json() },
);
