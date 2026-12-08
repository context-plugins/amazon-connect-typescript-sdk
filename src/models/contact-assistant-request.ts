import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiAgentInputSchema, type AiAgentInput } from "./ai-agent-input.js";
import { chatMessageSchema, type ChatMessage } from "./chat-message.js";
import { participantDetailsSchema, type ParticipantDetails } from "./participant-details.js";
import { persistentChatSchema, type PersistentChat } from "./persistent-chat.js";

export type ContactAssistantRequest = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  aiAgent: AiAgentInput;
  participantDetails: ParticipantDetails;
  initialMessage?: ChatMessage;
  /**
   * A map of key-value pairs to associate with the contact. We make these attributes available to
   * flows as standard contact attributes. You can provide up to 32,768 UTF-8 bytes across all
   * key-value pairs for each contact.
   */
  attributes?: Record<string, string>;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  persistentChat?: PersistentChat;
  /**
   * The identifier of an Connect Customer contact related to the new assistant contact. You cannot
   * provide both RelatedContactId and PersistentChat.
   */
  relatedContactId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactAssistantRequestSchema: Schema<ContactAssistantRequest> =
  s.object<ContactAssistantRequest>(
    {
      instanceId: s.string(),
      aiAgent: aiAgentInputSchema,
      participantDetails: participantDetailsSchema,
      initialMessage: s.optional(s.lazy(() => chatMessageSchema)),
      attributes: s.optional(s.record(s.string(), s.string())),
      clientToken: s.optional(s.string()),
      persistentChat: s.optional(s.lazy(() => persistentChatSchema)),
      relatedContactId: s.optional(s.string()),
      _keysMap: {
        instanceId: "InstanceId",
        aiAgent: "AiAgent",
        participantDetails: "ParticipantDetails",
        initialMessage: "InitialMessage",
        attributes: "Attributes",
        clientToken: "ClientToken",
        persistentChat: "PersistentChat",
        relatedContactId: "RelatedContactId",
      },
    },
    { additionalProperties: s.json() },
  );
