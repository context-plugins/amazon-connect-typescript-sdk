import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactScreenSharingRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactScreenSharingRequestSchema: Schema<ContactScreenSharingRequest> =
  s.object<ContactScreenSharingRequest>(
    {
      clientToken: s.optional(s.string()),
      instanceId: s.string(),
      contactId: s.string(),
      _keysMap: {
        clientToken: "ClientToken",
        instanceId: "InstanceId",
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
