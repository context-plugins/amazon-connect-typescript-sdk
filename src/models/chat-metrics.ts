import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { chatContactMetricsSchema, type ChatContactMetrics } from "./chat-contact-metrics.js";
import { participantMetricsSchema, type ParticipantMetrics } from "./participant-metrics.js";

export type ChatMetrics = {
  chatContactMetrics?: ChatContactMetrics;
  agentMetrics?: ParticipantMetrics;
  customerMetrics?: ParticipantMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const chatMetricsSchema: Schema<ChatMetrics> = s.object<ChatMetrics>(
  {
    chatContactMetrics: s.optional(s.lazy(() => chatContactMetricsSchema)),
    agentMetrics: s.optional(s.lazy(() => participantMetricsSchema)),
    customerMetrics: s.optional(s.lazy(() => participantMetricsSchema)),
    _keysMap: {
      chatContactMetrics: "ChatContactMetrics",
      agentMetrics: "AgentMetrics",
      customerMetrics: "CustomerMetrics",
    },
  },
  { additionalProperties: s.json() },
);
