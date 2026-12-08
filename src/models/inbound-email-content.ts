import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inboundRawMessageSchema, type InboundRawMessage } from "./inbound-raw-message.js";

export type InboundEmailContent = {
  /** The message source type, that is, RAW. @default "RAW" */
  messageSourceType?: "RAW";
  rawMessage?: InboundRawMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundEmailContentSchema: Schema<InboundEmailContent> = s.object<InboundEmailContent>(
  {
    messageSourceType: s.defaulted(s.literal("RAW"), "RAW"),
    rawMessage: s.optional(s.lazy(() => inboundRawMessageSchema)),
    _keysMap: {
      messageSourceType: "MessageSourceType",
      rawMessage: "RawMessage",
    },
  },
  { additionalProperties: s.json() },
);
