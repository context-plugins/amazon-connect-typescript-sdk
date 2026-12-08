import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the item: message or event. */
export const TypeItem = {
  Typing: "TYPING",
  ParticipantJoined: "PARTICIPANT_JOINED",
  ParticipantLeft: "PARTICIPANT_LEFT",
  ChatEnded: "CHAT_ENDED",
  TransferSucceeded: "TRANSFER_SUCCEEDED",
  TransferFailed: "TRANSFER_FAILED",
  Message: "MESSAGE",
  Event: "EVENT",
  Attachment: "ATTACHMENT",
  ConnectionAck: "CONNECTION_ACK",
  MessageDelivered: "MESSAGE_DELIVERED",
  MessageRead: "MESSAGE_READ",
} as const;
export type TypeItem = (typeof TypeItem)[keyof typeof TypeItem] | (string & {});

export const typeItemSchema: EnumSchema<TypeItem> = s.enumOf<TypeItem>(TypeItem);
