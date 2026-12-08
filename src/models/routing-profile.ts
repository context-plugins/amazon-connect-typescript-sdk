import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAvailabilityTimerSchema, type AgentAvailabilityTimer } from "./agent-availability-timer.js";
import { mediaConcurrencySchema, type MediaConcurrency } from "./media-concurrency.js";

export type RoutingProfile = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId?: string;
  /** The name of the routing profile. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the routing profile. */
  routingProfileArn?: string;
  /** The identifier of the routing profile. */
  routingProfileId?: string;
  /** The description of the routing profile. */
  description?: string;
  /** The channels agents can handle in the Contact Control Panel (CCP) for this routing profile. */
  mediaConcurrencies?: MediaConcurrency[];
  /** The identifier of the default outbound queue for this routing profile. */
  defaultOutboundQueueId?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The number of associated queues in routing profile. */
  numberOfAssociatedQueues?: number;
  /** The number of associated manual assignment queues in routing profile. */
  numberOfAssociatedManualAssignmentQueues?: number;
  /** The number of associated users in routing profile. */
  numberOfAssociatedUsers?: number;
  /**
   * Whether agents with this routing profile will have their routing order calculated based on time
   * since their last inbound contact or longest idle time.
   */
  agentAvailabilityTimer?: AgentAvailabilityTimer;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Whether this a default routing profile. */
  isDefault?: boolean;
  /** The IDs of the associated queue. */
  associatedQueueIds?: string[];
  /** The IDs of the associated manual assignment queues. */
  associatedManualAssignmentQueueIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileSchema: Schema<RoutingProfile> = s.object<RoutingProfile>(
  {
    instanceId: s.optional(s.string()),
    name: s.optional(s.string()),
    routingProfileArn: s.optional(s.string()),
    routingProfileId: s.optional(s.string()),
    description: s.optional(s.string()),
    mediaConcurrencies: s.optional(s.array(s.lazy(() => mediaConcurrencySchema))),
    defaultOutboundQueueId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    numberOfAssociatedQueues: s.optional(s.int()),
    numberOfAssociatedManualAssignmentQueues: s.optional(s.int()),
    numberOfAssociatedUsers: s.optional(s.int()),
    agentAvailabilityTimer: s.optional(s.lazy(() => agentAvailabilityTimerSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    isDefault: s.optional(s.boolean()),
    associatedQueueIds: s.optional(s.array(s.string())),
    associatedManualAssignmentQueueIds: s.optional(s.array(s.string())),
    _keysMap: {
      instanceId: "InstanceId",
      name: "Name",
      routingProfileArn: "RoutingProfileArn",
      routingProfileId: "RoutingProfileId",
      description: "Description",
      mediaConcurrencies: "MediaConcurrencies",
      defaultOutboundQueueId: "DefaultOutboundQueueId",
      tags: "Tags",
      numberOfAssociatedQueues: "NumberOfAssociatedQueues",
      numberOfAssociatedManualAssignmentQueues: "NumberOfAssociatedManualAssignmentQueues",
      numberOfAssociatedUsers: "NumberOfAssociatedUsers",
      agentAvailabilityTimer: "AgentAvailabilityTimer",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      isDefault: "IsDefault",
      associatedQueueIds: "AssociatedQueueIds",
      associatedManualAssignmentQueueIds: "AssociatedManualAssignmentQueueIds",
    },
  },
  { additionalProperties: s.json() },
);
