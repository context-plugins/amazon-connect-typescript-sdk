import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantMessageRequest = {
  /**
   * The type of the content. Possible types are text/plain, text/markdown, application/json, and
   * application/vnd.amazonaws.connect.message.interactive.response. Supported types on the contact
   * are configured through SupportedMessagingContentTypes on StartChatContact and
   * StartOutboundChatContact. For Apple Messages for Business, SMS, and WhatsApp Business Messaging
   * contacts, only text/plain is supported.
   */
  contentType: string;
  /**
   * The content of the message. Maximum of 16,384 bytes for all content types (text/plain,
   * text/markdown, application/json, and
   * application/vnd.amazonaws.connect.message.interactive.response). Some messaging channels
   * enforce lower limits. For channel-specific message size limits, see Chat message size limits by
   * channel in the Amazon Connect Customer Administrator Guide.
   */
  content: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantMessageRequestSchema: Schema<ParticipantMessageRequest> =
  s.object<ParticipantMessageRequest>(
    {
      contentType: s.string(),
      content: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        contentType: "ContentType",
        content: "Content",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
