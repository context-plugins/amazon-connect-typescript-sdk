import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChatMessage = {
  /**
   * The type of the content. Supported types are text/plain, text/markdown, application/json, and
   * application/vnd.amazonaws.connect.message.interactive.response.
   */
  contentType: string;
  /**
   * The content of the chat message. Maximum of 16,384 bytes for all content types (text/plain,
   * text/markdown, application/json, and
   * application/vnd.amazonaws.connect.message.interactive.response). Some messaging channels
   * enforce lower limits. For channel-specific message size limits, see Chat message size limits by
   * channel in the Amazon Connect Customer Administrator Guide.
   */
  content: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatMessageSchema: Schema<ChatMessage> = s.object<ChatMessage>(
  {
    contentType: s.string(),
    content: s.string(),
    _keysMap: {
      contentType: "ContentType",
      content: "Content",
    },
  },
  { additionalProperties: s.json() },
);
