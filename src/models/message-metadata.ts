import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageProcessingStatusSchema, type MessageProcessingStatus } from "./message-processing-status.js";
import { receiptSchema, type Receipt } from "./receipt.js";

export type MessageMetadata = {
  /** The identifier of the message that contains the metadata information. */
  messageId?: string;
  /** The list of receipt information for a message for different recipients. */
  receipts?: Receipt[];
  /** The status of Message Processing for the message. */
  messageProcessingStatus?: MessageProcessingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageMetadataSchema: Schema<MessageMetadata> = s.object<MessageMetadata>(
  {
    messageId: s.optional(s.string()),
    receipts: s.optional(s.array(s.lazy(() => receiptSchema))),
    messageProcessingStatus: s.optional(s.lazy(() => messageProcessingStatusSchema)),
    _keysMap: {
      messageId: "MessageId",
      receipts: "Receipts",
      messageProcessingStatus: "MessageProcessingStatus",
    },
  },
  { additionalProperties: s.json() },
);
