import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutboundRawMessage = {
  /** The email subject. */
  subject: string;
  /** The email message body. */
  body: string;
  /** Type of content, that is, text/plain or text/html. */
  contentType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundRawMessageSchema: Schema<OutboundRawMessage> = s.object<OutboundRawMessage>(
  {
    subject: s.string(),
    body: s.string(),
    contentType: s.string(),
    _keysMap: {
      subject: "Subject",
      body: "Body",
      contentType: "ContentType",
    },
  },
  { additionalProperties: s.json() },
);
