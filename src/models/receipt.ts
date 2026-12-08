import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Receipt = {
  /** The time when the message was delivered to the recipient. */
  deliveredTimestamp?: string;
  /** The time when the message was read by the recipient. */
  readTimestamp?: string;
  /** The identifier of the recipient of the message. */
  recipientParticipantId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const receiptSchema: Schema<Receipt> = s.object<Receipt>(
  {
    deliveredTimestamp: s.optional(s.string()),
    readTimestamp: s.optional(s.string()),
    recipientParticipantId: s.optional(s.string()),
    _keysMap: {
      deliveredTimestamp: "DeliveredTimestamp",
      readTimestamp: "ReadTimestamp",
      recipientParticipantId: "RecipientParticipantId",
    },
  },
  { additionalProperties: s.json() },
);
