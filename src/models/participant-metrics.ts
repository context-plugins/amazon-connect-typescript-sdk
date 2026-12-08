import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { participantTypeSchema, type ParticipantType } from "./participant-type.js";

export type ParticipantMetrics = {
  /** The Participant's ID. */
  participantId?: string;
  /**
   * Information about the conversation participant. Following are the participant types: [Agent,
   * Customer, Supervisor].
   */
  participantType?: ParticipantType;
  /** A boolean flag indicating whether the chat conversation was abandoned by a Participant. */
  conversationAbandon?: boolean;
  /** Number of chat messages sent by Participant. */
  messagesSent?: number;
  /** Number of chat messages sent by Participant. */
  numResponses?: number;
  /** Number of chat characters sent by Participant. */
  messageLengthInChars?: number;
  /** Total chat response time by Participant. */
  totalResponseTimeInMillis?: number;
  /** Maximum chat response time by Participant. */
  maxResponseTimeInMillis?: number;
  /** Timestamp of last chat message by Participant. */
  lastMessageTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantMetricsSchema: Schema<ParticipantMetrics> = s.object<ParticipantMetrics>(
  {
    participantId: s.optional(s.string()),
    participantType: s.optional(s.lazy(() => participantTypeSchema)),
    conversationAbandon: s.optional(s.boolean()),
    messagesSent: s.optional(s.int()),
    numResponses: s.optional(s.int()),
    messageLengthInChars: s.optional(s.int()),
    totalResponseTimeInMillis: s.optional(s.int()),
    maxResponseTimeInMillis: s.optional(s.int()),
    lastMessageTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      participantId: "ParticipantId",
      participantType: "ParticipantType",
      conversationAbandon: "ConversationAbandon",
      messagesSent: "MessagesSent",
      numResponses: "NumResponses",
      messageLengthInChars: "MessageLengthInChars",
      totalResponseTimeInMillis: "TotalResponseTimeInMillis",
      maxResponseTimeInMillis: "MaxResponseTimeInMillis",
      lastMessageTimestamp: "LastMessageTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
