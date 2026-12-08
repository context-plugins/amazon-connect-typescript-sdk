import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileQueueReferenceSchema,
  type RoutingProfileQueueReference,
} from "./routing-profile-queue-reference.js";

export type RoutingProfileQueueConfig = {
  queueReference: RoutingProfileQueueReference;
  /**
   * The order in which contacts are to be handled for the queue. For more information, see Queues:
   * priority and delay.
   */
  priority: number;
  /**
   * The delay, in seconds, a contact should be in the queue before they are routed to an available
   * agent. For more information, see Queues: priority and delay in the Connect Customer
   * Administrator Guide.
   */
  delay: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileQueueConfigSchema: Schema<RoutingProfileQueueConfig> =
  s.object<RoutingProfileQueueConfig>(
    {
      queueReference: routingProfileQueueReferenceSchema,
      priority: s.int(),
      delay: s.int(),
      _keysMap: {
        queueReference: "QueueReference",
        priority: "Priority",
        delay: "Delay",
      },
    },
    { additionalProperties: s.json() },
  );
