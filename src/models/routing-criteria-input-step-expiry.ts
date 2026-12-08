import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoutingCriteriaInputStepExpiry = {
  /**
   * The number of seconds that the contact will be routed only to agents matching this routing
   * step, if expiry was configured for this routing step.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingCriteriaInputStepExpirySchema: Schema<RoutingCriteriaInputStepExpiry> =
  s.object<RoutingCriteriaInputStepExpiry>(
    {
      durationInSeconds: s.optional(s.int()),
      _keysMap: {
        durationInSeconds: "DurationInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );
