import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageSourceTypeSchema, type MessageSourceType } from "./message-source-type.js";
import { outboundRawMessageSchema, type OutboundRawMessage } from "./outbound-raw-message.js";
import { templatedMessageConfigSchema, type TemplatedMessageConfig } from "./templated-message-config.js";

export type OutboundEmailContent = {
  /** The message source type, that is, RAW or TEMPLATE. */
  messageSourceType: MessageSourceType;
  templatedMessageConfig?: TemplatedMessageConfig;
  rawMessage?: OutboundRawMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outboundEmailContentSchema: Schema<OutboundEmailContent> = s.object<OutboundEmailContent>(
  {
    messageSourceType: messageSourceTypeSchema,
    templatedMessageConfig: s.optional(s.lazy(() => templatedMessageConfigSchema)),
    rawMessage: s.optional(s.lazy(() => outboundRawMessageSchema)),
    _keysMap: {
      messageSourceType: "MessageSourceType",
      templatedMessageConfig: "TemplatedMessageConfig",
      rawMessage: "RawMessage",
    },
  },
  { additionalProperties: s.json() },
);
