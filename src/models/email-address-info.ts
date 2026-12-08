import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddressInfo = {
  /** The email address, including the domain. */
  emailAddress: string;
  /** The display name of email address. */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressInfoSchema: Schema<EmailAddressInfo> = s.object<EmailAddressInfo>(
  {
    emailAddress: s.string(),
    displayName: s.optional(s.string()),
    _keysMap: {
      emailAddress: "EmailAddress",
      displayName: "DisplayName",
    },
  },
  { additionalProperties: s.json() },
);
