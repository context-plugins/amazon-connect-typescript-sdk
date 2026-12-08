import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddressesRequest = {
  /** The description of the email address. */
  description?: string;
  /** The email address, including the domain. */
  emailAddress: string;
  /** The display name of email address */
  displayName?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressesRequestSchema: Schema<EmailAddressesRequest> = s.object<EmailAddressesRequest>(
  {
    description: s.optional(s.string()),
    emailAddress: s.string(),
    displayName: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    clientToken: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      emailAddress: "EmailAddress",
      displayName: "DisplayName",
      tags: "Tags",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
