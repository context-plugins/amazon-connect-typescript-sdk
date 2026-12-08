import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeChatEventSchema, type TypeChatEvent } from "./type-chat-event.js";

export type ChatEvent = {
  /** Type of chat integration event. */
  type: TypeChatEvent;
  /**
   * Type of content. This is required when Type is MESSAGE or EVENT. For allowed message content
   * types, see the ContentType parameter in the SendMessage topic in the Connect Customer
   * Participant Service API Reference. For allowed event content types, see the ContentType
   * parameter in the SendEvent topic in the Connect Customer Participant Service API Reference.
   */
  contentType?: string;
  /**
   * Content of the message or event. This is required when Type is MESSAGE and for certain
   * ContentTypes when Type is EVENT. For allowed message content, see the Content parameter in the
   * SendMessage topic in the Connect Customer Participant Service API Reference. For allowed event
   * content, see the Content parameter in the SendEvent topic in the Connect Customer Participant
   * Service API Reference.
   */
  content?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatEventSchema: Schema<ChatEvent> = s.object<ChatEvent>(
  {
    type: typeChatEventSchema,
    contentType: s.optional(s.string()),
    content: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      contentType: "ContentType",
      content: "Content",
    },
  },
  { additionalProperties: s.json() },
);
