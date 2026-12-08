import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stepSchema, type Step } from "./step.js";

export type RoutingCriteria = {
  /**
   * List of routing steps. When Connect Customer does not find an available agent meeting the
   * requirements in a step for a given step duration, the routing criteria will move on to the next
   * step sequentially until a join is completed with an agent. When all steps are exhausted, the
   * contact will be offered to any agent in the queue.
   */
  steps?: Step[];
  /**
   * The timestamp indicating when the routing criteria is set to active. A routing criteria is
   * activated when contact is transferred to a queue. ActivationTimestamp will be set on routing
   * criteria for contacts in agent queue even though Routing criteria is never activated for
   * contacts in agent queue.
   */
  activationTimestamp?: Date;
  /** Information about the index of the routing criteria. */
  index?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingCriteriaSchema: Schema<RoutingCriteria> = s.object<RoutingCriteria>(
  {
    steps: s.optional(s.array(s.lazy(() => stepSchema))),
    activationTimestamp: s.optional(s.dateTime()),
    index: s.optional(s.int()),
    _keysMap: {
      steps: "Steps",
      activationTimestamp: "ActivationTimestamp",
      index: "Index",
    },
  },
  { additionalProperties: s.json() },
);
