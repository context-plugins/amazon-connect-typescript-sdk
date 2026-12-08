import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetCrossRegionRoutingResponse = {
  /**
   * The list of Regions for which cross-region routing is currently disabled (isolated). When a
   * Region appears in this list, contacts originating in that Region will not be routed to agents
   * in other Regions, and agents in that Region will not receive contacts from other Regions.
   */
  isolatedRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCrossRegionRoutingResponseSchema: Schema<GetCrossRegionRoutingResponse> =
  s.object<GetCrossRegionRoutingResponse>(
    {
      isolatedRegions: s.optional(s.array(s.string())),
      _keysMap: {
        isolatedRegions: "IsolatedRegions",
      },
    },
    { additionalProperties: s.json() },
  );
