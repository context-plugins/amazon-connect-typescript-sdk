import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactTransferRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** The identifier for the queue. */
  queueId?: string;
  /** The identifier for the user. This can be the ID or the ARN of the user. */
  userId?: string;
  /** The identifier of the flow. */
  contactFlowId: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactTransferRequestSchema: Schema<ContactTransferRequest> = s.object<ContactTransferRequest>(
  {
    instanceId: s.string(),
    contactId: s.string(),
    queueId: s.optional(s.string()),
    userId: s.optional(s.string()),
    contactFlowId: s.string(),
    clientToken: s.optional(s.string()),
    _keysMap: {
      instanceId: "InstanceId",
      contactId: "ContactId",
      queueId: "QueueId",
      userId: "UserId",
      contactFlowId: "ContactFlowId",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
