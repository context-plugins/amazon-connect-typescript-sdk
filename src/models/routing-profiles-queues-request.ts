import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileQueueConfigSchema,
  type RoutingProfileQueueConfig,
} from "./routing-profile-queue-config.js";

export type RoutingProfilesQueuesRequest = {
  /**
   * The queues to be updated for this routing profile. Queues must first be associated to the
   * routing profile. You can do this using AssociateRoutingProfileQueues.
   */
  queueConfigs: RoutingProfileQueueConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesQueuesRequestSchema: Schema<RoutingProfilesQueuesRequest> =
  s.object<RoutingProfilesQueuesRequest>(
    {
      queueConfigs: s.array(s.lazy(() => routingProfileQueueConfigSchema)),
      _keysMap: {
        queueConfigs: "QueueConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
