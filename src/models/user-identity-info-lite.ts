import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserIdentityInfoLite = {
  /** The user's first name. */
  firstName?: string;
  /** The user's last name. */
  lastName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userIdentityInfoLiteSchema: Schema<UserIdentityInfoLite> = s.object<UserIdentityInfoLite>(
  {
    firstName: s.optional(s.string()),
    lastName: s.optional(s.string()),
    _keysMap: {
      firstName: "FirstName",
      lastName: "LastName",
    },
  },
  { additionalProperties: s.json() },
);
