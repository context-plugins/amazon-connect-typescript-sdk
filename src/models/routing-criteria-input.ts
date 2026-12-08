import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  routingCriteriaInputStepSchema,
  type RoutingCriteriaInputStep,
} from "./routing-criteria-input-step.js";

export type RoutingCriteriaInput = {
  /**
   * When Connect Customer does not find an available agent meeting the requirements in a step for a
   * given step duration, the routing criteria will move on to the next step sequentially until a
   * join is completed with an agent. When all steps are exhausted, the contact will be offered to
   * any agent in the queue.
   */
  steps?: RoutingCriteriaInputStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingCriteriaInputSchema: Schema<RoutingCriteriaInput> = s.object<RoutingCriteriaInput>(
  {
    steps: s.optional(s.array(s.lazy(() => routingCriteriaInputStepSchema))),
    _keysMap: {
      steps: "Steps",
    },
  },
  { additionalProperties: s.json() },
);
