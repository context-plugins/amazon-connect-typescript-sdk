import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the other channels that can be routed to an agent handling their current channel. */
export const BehaviorType = {
  RouteCurrentChannelOnly: "ROUTE_CURRENT_CHANNEL_ONLY",
  RouteAnyChannel: "ROUTE_ANY_CHANNEL",
} as const;
export type BehaviorType = (typeof BehaviorType)[keyof typeof BehaviorType] | (string & {});

export const behaviorTypeSchema: EnumSchema<BehaviorType> = s.enumOf<BehaviorType>(BehaviorType);
