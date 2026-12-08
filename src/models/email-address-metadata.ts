import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasConfigurationSchema, type AliasConfiguration } from "./alias-configuration.js";

export type EmailAddressMetadata = {
  /** The identifier of the email address. */
  emailAddressId?: string;
  /** The Amazon Resource Name (ARN) of the email address. */
  emailAddressArn?: string;
  /** The email address, including the domain. */
  emailAddress?: string;
  /** The description of the email address. */
  description?: string;
  /** The display name of email address. */
  displayName?: string;
  /**
   * A list of alias configurations for this email address, showing which email addresses forward to
   * this primary address. Each configuration contains the email address ID of an alias that
   * forwards emails to this address.
   */
  aliasConfigurations?: AliasConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressMetadataSchema: Schema<EmailAddressMetadata> = s.object<EmailAddressMetadata>(
  {
    emailAddressId: s.optional(s.string()),
    emailAddressArn: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    description: s.optional(s.string()),
    displayName: s.optional(s.string()),
    aliasConfigurations: s.optional(s.array(s.lazy(() => aliasConfigurationSchema))),
    _keysMap: {
      emailAddressId: "EmailAddressId",
      emailAddressArn: "EmailAddressArn",
      emailAddress: "EmailAddress",
      description: "Description",
      displayName: "DisplayName",
      aliasConfigurations: "AliasConfigurations",
    },
  },
  { additionalProperties: s.json() },
);
