import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageProcessingStatusSchema, type MessageProcessingStatus } from "./message-processing-status.js";

export type MessageProcessingMetadata = {
  /** The status of Message Processing for the message. */
  messageProcessingStatus?: MessageProcessingStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messageProcessingMetadataSchema: Schema<MessageProcessingMetadata> =
  s.object<MessageProcessingMetadata>(
    {
      messageProcessingStatus: s.optional(s.lazy(() => messageProcessingStatusSchema)),
      _keysMap: {
        messageProcessingStatus: "MessageProcessingStatus",
      },
    },
    { additionalProperties: s.json() },
  );
