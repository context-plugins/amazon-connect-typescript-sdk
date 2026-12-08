import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CrossRegionRoutingRequest = {
  /**
   * Set to true to disable cross-region routing for all Regions associated with this instance. Set
   * to false to re-enable cross-region routing.
   */
  isolatedAll: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const crossRegionRoutingRequestSchema: Schema<CrossRegionRoutingRequest> =
  s.object<CrossRegionRoutingRequest>(
    {
      isolatedAll: s.boolean(),
      _keysMap: {
        isolatedAll: "IsolatedAll",
      },
    },
    { additionalProperties: s.json() },
  );
