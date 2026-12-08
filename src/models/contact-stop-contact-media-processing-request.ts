import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactStopContactMediaProcessingRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The identifier of the contact. */
  contactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStopContactMediaProcessingRequestSchema: Schema<ContactStopContactMediaProcessingRequest> =
  s.object<ContactStopContactMediaProcessingRequest>(
    {
      instanceId: s.optional(s.string()),
      contactId: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
      },
    },
    { additionalProperties: s.json() },
  );
