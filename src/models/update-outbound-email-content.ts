import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateOutboundRawMessageSchema,
  type UpdateOutboundRawMessage,
} from "./update-outbound-raw-message.js";

export type UpdateOutboundEmailContent = {
  /** The message source type. The only supported value is RAW. @default "RAW" */
  messageSourceType?: "RAW";
  rawMessage: UpdateOutboundRawMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateOutboundEmailContentSchema: Schema<UpdateOutboundEmailContent> =
  s.object<UpdateOutboundEmailContent>(
    {
      messageSourceType: s.defaulted(s.literal("RAW"), "RAW"),
      rawMessage: updateOutboundRawMessageSchema,
      _keysMap: {
        messageSourceType: "MessageSourceType",
        rawMessage: "RawMessage",
      },
    },
    { additionalProperties: s.json() },
  );
