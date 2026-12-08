import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantEventRequest = {
  /**
   * The content type of the request. Supported types are:
   * application/vnd.amazonaws.connect.event.typing
   * application/vnd.amazonaws.connect.event.connection.acknowledged (is no longer maintained since
   * December 31, 2024) application/vnd.amazonaws.connect.event.message.delivered
   * application/vnd.amazonaws.connect.event.message.read
   */
  contentType: string;
  /**
   * The content of the event to be sent (for example, message text). For content related to message
   * receipts, this is supported in the form of a JSON string. Sample Content:
   * "{\"messageId\":\"11111111-aaaa-bbbb-cccc-EXAMPLE01234\"}"
   */
  content?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantEventRequestSchema: Schema<ParticipantEventRequest> =
  s.object<ParticipantEventRequest>(
    {
      contentType: s.string(),
      content: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        contentType: "ContentType",
        content: "Content",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
