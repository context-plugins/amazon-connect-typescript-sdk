import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileManualAssignmentQueueConfigSchema,
  type RoutingProfileManualAssignmentQueueConfig,
} from "./routing-profile-manual-assignment-queue-config.js";
import {
  routingProfileQueueConfigSchema,
  type RoutingProfileQueueConfig,
} from "./routing-profile-queue-config.js";

export type RoutingProfilesAssociateQueuesRequest = {
  /** The queues to associate with this routing profile. */
  queueConfigs?: RoutingProfileQueueConfig[];
  /**
   * The manual assignment queues to associate with this routing profile. For voice contacts, manual
   * assignment supports only agent-first callback contacts. Chat, email, and task contacts are
   * fully supported.
   */
  manualAssignmentQueueConfigs?: RoutingProfileManualAssignmentQueueConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesAssociateQueuesRequestSchema: Schema<RoutingProfilesAssociateQueuesRequest> =
  s.object<RoutingProfilesAssociateQueuesRequest>(
    {
      queueConfigs: s.optional(s.array(s.lazy(() => routingProfileQueueConfigSchema))),
      manualAssignmentQueueConfigs: s.optional(
        s.array(s.lazy(() => routingProfileManualAssignmentQueueConfigSchema)),
      ),
      _keysMap: {
        queueConfigs: "QueueConfigs",
        manualAssignmentQueueConfigs: "ManualAssignmentQueueConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
