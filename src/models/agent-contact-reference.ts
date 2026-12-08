import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentContactStateSchema, type AgentContactState } from "./agent-contact-state.js";
import {
  channelAmazonConnectServiceMetricsApiSchema,
  type ChannelAmazonConnectServiceMetricsApi,
} from "./channel-amazon-connect-service-metrics-api.js";
import {
  initiationMethodAmazonConnectServiceMetricsApiSchema,
  type InitiationMethodAmazonConnectServiceMetricsApi,
} from "./initiation-method-amazon-connect-service-metrics-api.js";
import { queueReferenceSchema, type QueueReference } from "./queue-reference.js";

export type AgentContactReference = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId?: string;
  /** The channel of the contact. */
  channel?: ChannelAmazonConnectServiceMetricsApi;
  /** How the contact was initiated. */
  initiationMethod?: InitiationMethodAmazonConnectServiceMetricsApi;
  /**
   * The state of the contact. When AgentContactState is set to CONNECTED_ONHOLD,
   * StateStartTimestamp is not changed. Instead, StateStartTimestamp reflects the time the contact
   * was CONNECTED to the agent.
   */
  agentContactState?: AgentContactState;
  /** The epoch timestamp when the contact state started. */
  stateStartTimestamp?: Date;
  /** The time at which the contact was connected to an agent. */
  connectedToAgentTimestamp?: Date;
  queue?: QueueReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentContactReferenceSchema: Schema<AgentContactReference> = s.object<AgentContactReference>(
  {
    contactId: s.optional(s.string()),
    channel: s.optional(s.lazy(() => channelAmazonConnectServiceMetricsApiSchema)),
    initiationMethod: s.optional(s.lazy(() => initiationMethodAmazonConnectServiceMetricsApiSchema)),
    agentContactState: s.optional(s.lazy(() => agentContactStateSchema)),
    stateStartTimestamp: s.optional(s.dateTime()),
    connectedToAgentTimestamp: s.optional(s.dateTime()),
    queue: s.optional(s.lazy(() => queueReferenceSchema)),
    _keysMap: {
      contactId: "ContactId",
      channel: "Channel",
      initiationMethod: "InitiationMethod",
      agentContactState: "AgentContactState",
      stateStartTimestamp: "StateStartTimestamp",
      connectedToAgentTimestamp: "ConnectedToAgentTimestamp",
      queue: "Queue",
    },
  },
  { additionalProperties: s.json() },
);
