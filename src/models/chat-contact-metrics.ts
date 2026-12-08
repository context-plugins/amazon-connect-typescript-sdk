import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ChatContactMetrics = {
  /**
   * A boolean flag indicating whether multiparty chat or supervisor barge were enabled on this
   * contact.
   */
  multiParty?: boolean;
  /** The number of chat messages on the contact. */
  totalMessages?: number;
  /** The total number of bot and automated messages on a chat contact. */
  totalBotMessages?: number;
  /** The total number of characters from bot and automated messages on a chat contact. */
  totalBotMessageLengthInChars?: number;
  /** The time it took for a contact to end after the last customer message. */
  conversationCloseTimeInMillis?: number;
  /**
   * The number of conversation turns in a chat contact, which represents the back-and-forth
   * exchanges between customer and other participants.
   */
  conversationTurnCount?: number;
  /** The agent first response timestamp for a chat contact. */
  agentFirstResponseTimestamp?: Date;
  /** The time for an agent to respond after obtaining a chat contact. */
  agentFirstResponseTimeInMillis?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatContactMetricsSchema: Schema<ChatContactMetrics> = s.object<ChatContactMetrics>(
  {
    multiParty: s.optional(s.boolean()),
    totalMessages: s.optional(s.int()),
    totalBotMessages: s.optional(s.int()),
    totalBotMessageLengthInChars: s.optional(s.int()),
    conversationCloseTimeInMillis: s.optional(s.int()),
    conversationTurnCount: s.optional(s.int()),
    agentFirstResponseTimestamp: s.optional(s.dateTime()),
    agentFirstResponseTimeInMillis: s.optional(s.int()),
    _keysMap: {
      multiParty: "MultiParty",
      totalMessages: "TotalMessages",
      totalBotMessages: "TotalBotMessages",
      totalBotMessageLengthInChars: "TotalBotMessageLengthInChars",
      conversationCloseTimeInMillis: "ConversationCloseTimeInMillis",
      conversationTurnCount: "ConversationTurnCount",
      agentFirstResponseTimestamp: "AgentFirstResponseTimestamp",
      agentFirstResponseTimeInMillis: "AgentFirstResponseTimeInMillis",
    },
  },
  { additionalProperties: s.json() },
);
