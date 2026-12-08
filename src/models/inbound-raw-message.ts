import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InboundRawMessage = {
  /** The email subject. */
  subject: string;
  /** The email message body. */
  body: string;
  /** Type of content, that is, text/plain or text/html. */
  contentType: string;
  /** Headers present in inbound email. */
  headers?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundRawMessageSchema: Schema<InboundRawMessage> = s.object<InboundRawMessage>(
  {
    subject: s.string(),
    body: s.string(),
    contentType: s.string(),
    headers: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      subject: "Subject",
      body: "Body",
      contentType: "ContentType",
      headers: "Headers",
    },
  },
  { additionalProperties: s.json() },
);
