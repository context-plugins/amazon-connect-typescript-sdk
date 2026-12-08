import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileQueueReferenceSchema,
  type RoutingProfileQueueReference,
} from "./routing-profile-queue-reference.js";

export type RoutingProfileManualAssignmentQueueConfig = {
  queueReference: RoutingProfileQueueReference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfileManualAssignmentQueueConfigSchema: Schema<RoutingProfileManualAssignmentQueueConfig> =
  s.object<RoutingProfileManualAssignmentQueueConfig>(
    {
      queueReference: routingProfileQueueReferenceSchema,
      _keysMap: {
        queueReference: "QueueReference",
      },
    },
    { additionalProperties: s.json() },
  );
