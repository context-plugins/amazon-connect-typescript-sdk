import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasConfigurationSchema, type AliasConfiguration } from "./alias-configuration.js";

export type DescribeEmailAddressResponse = {
  /** The identifier of the email address. */
  emailAddressId?: string;
  /** The Amazon Resource Name (ARN) of the email address. */
  emailAddressArn?: string;
  /** The email address, including the domain. */
  emailAddress?: string;
  /** The display name of email address */
  displayName?: string;
  /** The description of the email address. */
  description?: string;
  /** The email address creation timestamp in ISO 8601 Datetime. */
  createTimestamp?: string;
  /** The email address last modification timestamp in ISO 8601 Datetime. */
  modifiedTimestamp?: string;
  /**
   * A list of alias configurations associated with this email address. Contains details about email
   * addresses that forward to this primary email address. The list can contain at most one alias
   * configuration per email address.
   */
  aliasConfigurations?: AliasConfiguration[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEmailAddressResponseSchema: Schema<DescribeEmailAddressResponse> =
  s.object<DescribeEmailAddressResponse>(
    {
      emailAddressId: s.optional(s.string()),
      emailAddressArn: s.optional(s.string()),
      emailAddress: s.optional(s.string()),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      createTimestamp: s.optional(s.string()),
      modifiedTimestamp: s.optional(s.string()),
      aliasConfigurations: s.optional(s.array(s.lazy(() => aliasConfigurationSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        emailAddressId: "EmailAddressId",
        emailAddressArn: "EmailAddressArn",
        emailAddress: "EmailAddress",
        displayName: "DisplayName",
        description: "Description",
        createTimestamp: "CreateTimestamp",
        modifiedTimestamp: "ModifiedTimestamp",
        aliasConfigurations: "AliasConfigurations",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
