import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agentAvailabilityTimerRoutingProfilesRequestSchema,
  type AgentAvailabilityTimerRoutingProfilesRequest,
} from "./agent-availability-timer-routing-profiles-request.js";
import { mediaConcurrencySchema, type MediaConcurrency } from "./media-concurrency.js";
import {
  routingProfileManualAssignmentQueueConfigSchema,
  type RoutingProfileManualAssignmentQueueConfig,
} from "./routing-profile-manual-assignment-queue-config.js";
import {
  routingProfileQueueConfigSchema,
  type RoutingProfileQueueConfig,
} from "./routing-profile-queue-config.js";

export type RoutingProfilesRequest = {
  /** The name of the routing profile. Must not be more than 127 characters. */
  name: string;
  /** Description of the routing profile. Must not be more than 250 characters. */
  description: string;
  /** The default outbound queue for the routing profile. */
  defaultOutboundQueueId: string;
  /**
   * The inbound queues associated with the routing profile. If no queue is added, the agent can
   * make only outbound calls. The limit of 10 array members applies to the maximum number of
   * RoutingProfileQueueConfig objects that can be passed during a CreateRoutingProfile API request.
   * It is different from the quota of 50 queues per routing profile per instance that is listed in
   * Connect Customer service quotas.
   */
  queueConfigs?: RoutingProfileQueueConfig[];
  /**
   * The manual assignment queues associated with the routing profile. If no queue is added, agents
   * and supervisors can't pick or assign any contacts from this routing profile. The limit of 10
   * array members applies to the maximum number of RoutingProfileManualAssignmentQueueConfig
   * objects that can be passed during a CreateRoutingProfile API request. It is different from the
   * quota of 50 queues per routing profile per instance that is listed in Connect Customer service
   * quotas. For voice contacts, manual assignment supports only agent-first callback contacts.
   * Chat, email, and task contacts are fully s
   */
  manualAssignmentQueueConfigs?: RoutingProfileManualAssignmentQueueConfig[];
  /**
   * The channels that agents can handle in the Contact Control Panel (CCP) for this routing
   * profile.
   */
  mediaConcurrencies: MediaConcurrency[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * Whether agents with this routing profile will have their routing order calculated based on
   * longest idle time or time since their last inbound contact.
   */
  agentAvailabilityTimer?: AgentAvailabilityTimerRoutingProfilesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesRequestSchema: Schema<RoutingProfilesRequest> = s.object<RoutingProfilesRequest>(
  {
    name: s.string(),
    description: s.string(),
    defaultOutboundQueueId: s.string(),
    queueConfigs: s.optional(s.array(s.lazy(() => routingProfileQueueConfigSchema))),
    manualAssignmentQueueConfigs: s.optional(
      s.array(s.lazy(() => routingProfileManualAssignmentQueueConfigSchema)),
    ),
    mediaConcurrencies: s.array(s.lazy(() => mediaConcurrencySchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    agentAvailabilityTimer: s.optional(s.lazy(() => agentAvailabilityTimerRoutingProfilesRequestSchema)),
    _keysMap: {
      name: "Name",
      description: "Description",
      defaultOutboundQueueId: "DefaultOutboundQueueId",
      queueConfigs: "QueueConfigs",
      manualAssignmentQueueConfigs: "ManualAssignmentQueueConfigs",
      mediaConcurrencies: "MediaConcurrencies",
      tags: "Tags",
      agentAvailabilityTimer: "AgentAvailabilityTimer",
    },
  },
  { additionalProperties: s.json() },
);
