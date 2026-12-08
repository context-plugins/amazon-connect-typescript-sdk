import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the routing behavior for an agent handling their current channel and workload type. */
export const ChannelWorkloadBehaviorType = {
  RouteCurrentChannelCurrentWorkloadtypeOnly: "ROUTE_CURRENT_CHANNEL_CURRENT_WORKLOADTYPE_ONLY",
  RouteCurrentChannelAnyWorkloadtypeOnly: "ROUTE_CURRENT_CHANNEL_ANY_WORKLOADTYPE_ONLY",
  RouteAnyChannelAnyWorkloadType: "ROUTE_ANY_CHANNEL_ANY_WORKLOAD_TYPE",
} as const;
export type ChannelWorkloadBehaviorType =
  | (typeof ChannelWorkloadBehaviorType)[keyof typeof ChannelWorkloadBehaviorType]
  | (string & {});

export const channelWorkloadBehaviorTypeSchema: EnumSchema<ChannelWorkloadBehaviorType> =
  s.enumOf<ChannelWorkloadBehaviorType>(ChannelWorkloadBehaviorType);
