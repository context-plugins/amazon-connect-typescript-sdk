import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { disconnectReasonSchema, type DisconnectReason } from "./disconnect-reason.js";

export type ContactStopRequest = {
  /** The ID of the contact. */
  contactId: string;
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  disconnectReason?: DisconnectReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStopRequestSchema: Schema<ContactStopRequest> = s.object<ContactStopRequest>(
  {
    contactId: s.string(),
    instanceId: s.string(),
    disconnectReason: s.optional(s.lazy(() => disconnectReasonSchema)),
    _keysMap: {
      contactId: "ContactId",
      instanceId: "InstanceId",
      disconnectReason: "DisconnectReason",
    },
  },
  { additionalProperties: s.json() },
);
