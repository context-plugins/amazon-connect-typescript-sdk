import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aliasConfigurationSchema, type AliasConfiguration } from "./alias-configuration.js";

export type EmailAddressesDisassociateAliasRequest = {
  aliasConfiguration: AliasConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emailAddressesDisassociateAliasRequestSchema: Schema<EmailAddressesDisassociateAliasRequest> =
  s.object<EmailAddressesDisassociateAliasRequest>(
    {
      aliasConfiguration: aliasConfigurationSchema,
      clientToken: s.optional(s.string()),
      _keysMap: {
        aliasConfiguration: "AliasConfiguration",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
