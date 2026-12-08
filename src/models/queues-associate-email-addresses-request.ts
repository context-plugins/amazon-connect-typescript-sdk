import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { emailAddressConfigSchema, type EmailAddressConfig } from "./email-address-config.js";

export type QueuesAssociateEmailAddressesRequest = {
  /**
   * Configuration list containing the email addresses to associate with the queue. Each
   * configuration specifies an email address ID that should be linked to this queue for routing
   * purposes.
   */
  emailAddressesConfig: EmailAddressConfig[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesAssociateEmailAddressesRequestSchema: Schema<QueuesAssociateEmailAddressesRequest> =
  s.object<QueuesAssociateEmailAddressesRequest>(
    {
      emailAddressesConfig: s.array(s.lazy(() => emailAddressConfigSchema)),
      clientToken: s.optional(s.string()),
      _keysMap: {
        emailAddressesConfig: "EmailAddressesConfig",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
