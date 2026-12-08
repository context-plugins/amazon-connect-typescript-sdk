import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficDistributionGroupSchema,
  type TrafficDistributionGroup,
} from "./traffic-distribution-group.js";

export type DescribeTrafficDistributionGroupResponse = {
  trafficDistributionGroup?: TrafficDistributionGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrafficDistributionGroupResponseSchema: Schema<DescribeTrafficDistributionGroupResponse> =
  s.object<DescribeTrafficDistributionGroupResponse>(
    {
      trafficDistributionGroup: s.optional(s.lazy(() => trafficDistributionGroupSchema)),
      _keysMap: {
        trafficDistributionGroup: "TrafficDistributionGroup",
      },
    },
    { additionalProperties: s.json() },
  );
