import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  chatStreamingConfigurationSchema,
  type ChatStreamingConfiguration,
} from "./chat-streaming-configuration.js";

export type ContactStartStreamingRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The identifier of the contact. This is the identifier of the contact associated with the first
   * interaction with the contact center.
   */
  contactId: string;
  chatStreamingConfiguration: ChatStreamingConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactStartStreamingRequestSchema: Schema<ContactStartStreamingRequest> =
  s.object<ContactStartStreamingRequest>(
    {
      instanceId: s.string(),
      contactId: s.string(),
      chatStreamingConfiguration: chatStreamingConfigurationSchema,
      clientToken: s.string(),
      _keysMap: {
        instanceId: "InstanceId",
        contactId: "ContactId",
        chatStreamingConfiguration: "ChatStreamingConfiguration",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
