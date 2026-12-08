import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type QueuesDisassociateEmailAddressesRequest = {
  /**
   * List of email address identifiers to disassociate from the queue. These are the unique
   * identifiers of email addresses that should no longer be routed to this queue.
   */
  emailAddressesId: string[];
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuesDisassociateEmailAddressesRequestSchema: Schema<QueuesDisassociateEmailAddressesRequest> =
  s.object<QueuesDisassociateEmailAddressesRequest>(
    {
      emailAddressesId: s.array(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        emailAddressesId: "EmailAddressesId",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
