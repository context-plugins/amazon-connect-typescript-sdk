import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messageProcessingMetadataSchema,
  type MessageProcessingMetadata,
} from "./message-processing-metadata.js";

export type SendMessageResponse = {
  /** The ID of the message. */
  id?: string;
  /**
   * The time when the message was sent. It's specified in ISO 8601 format:
   * yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2019-11-08T02:41:28.172Z.
   */
  absoluteTime?: string;
  messageMetadata?: MessageProcessingMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendMessageResponseSchema: Schema<SendMessageResponse> = s.object<SendMessageResponse>(
  {
    id: s.optional(s.string()),
    absoluteTime: s.optional(s.string()),
    messageMetadata: s.optional(s.lazy(() => messageProcessingMetadataSchema)),
    _keysMap: {
      id: "Id",
      absoluteTime: "AbsoluteTime",
      messageMetadata: "MessageMetadata",
    },
  },
  { additionalProperties: s.json() },
);
