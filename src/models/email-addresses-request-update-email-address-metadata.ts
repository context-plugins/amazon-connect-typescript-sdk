import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EmailAddressesRequestUpdateEmailAddressMetadata = {
  /** The description of the email address. */
  description?: string;
  /** The display name of email address. */
  displayName?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressesRequestUpdateEmailAddressMetadataSchema: Schema<EmailAddressesRequestUpdateEmailAddressMetadata> =
  s.object<EmailAddressesRequestUpdateEmailAddressMetadata>(
    {
      description: s.optional(s.string()),
      displayName: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        displayName: "DisplayName",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
