import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateOutboundRawMessage = {
  /** The email message body. */
  body: string;
  /**
   * The content type of the email body. Valid values: text/plain – Plain text content. text/html –
   * HTML-formatted content.
   */
  contentType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOutboundRawMessageSchema: Schema<UpdateOutboundRawMessage> =
  s.object<UpdateOutboundRawMessage>(
    {
      body: s.string(),
      contentType: s.string(),
      _keysMap: {
        body: "Body",
        contentType: "ContentType",
      },
    },
    { additionalProperties: s.json() },
  );
