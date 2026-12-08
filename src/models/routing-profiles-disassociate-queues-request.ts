import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingProfileQueueReferenceSchema,
  type RoutingProfileQueueReference,
} from "./routing-profile-queue-reference.js";

export type RoutingProfilesDisassociateQueuesRequest = {
  /** The queues to disassociate from this routing profile. */
  queueReferences?: RoutingProfileQueueReference[];
  /** The manual assignment queues to disassociate with this routing profile. */
  manualAssignmentQueueReferences?: RoutingProfileQueueReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesDisassociateQueuesRequestSchema: Schema<RoutingProfilesDisassociateQueuesRequest> =
  s.object<RoutingProfilesDisassociateQueuesRequest>(
    {
      queueReferences: s.optional(s.array(s.lazy(() => routingProfileQueueReferenceSchema))),
      manualAssignmentQueueReferences: s.optional(s.array(s.lazy(() => routingProfileQueueReferenceSchema))),
      _keysMap: {
        queueReferences: "QueueReferences",
        manualAssignmentQueueReferences: "ManualAssignmentQueueReferences",
      },
    },
    { additionalProperties: s.json() },
  );
