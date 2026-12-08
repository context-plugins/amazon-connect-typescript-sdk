import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactStopStreamingRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The identifier of the contact. This is the identifier of the contact that is associated with
   * the first interaction with the contact center.
   */
  contactId: string;
  /** The identifier of the streaming configuration enabled. */
  streamingId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStopStreamingRequestSchema: Schema<ContactStopStreamingRequest> =
  s.object<ContactStopStreamingRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      streamingId: s.string(),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        streamingId: "StreamingId",
      },
    },
    { additionalProperties: s.json() },
  );
