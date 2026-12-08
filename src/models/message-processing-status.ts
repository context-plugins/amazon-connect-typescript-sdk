import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of Message Processing for the message. */
export const MessageProcessingStatus = {
  Processing: "PROCESSING",
  Failed: "FAILED",
  Rejected: "REJECTED",
} as const;
export type MessageProcessingStatus =
  | (typeof MessageProcessingStatus)[keyof typeof MessageProcessingStatus]
  | (string & {});

export const messageProcessingStatusSchema: EnumSchema<MessageProcessingStatus> =
  s.enumOf<MessageProcessingStatus>(MessageProcessingStatus);
