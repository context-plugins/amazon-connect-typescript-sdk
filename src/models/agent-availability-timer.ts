import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether agents with this routing profile will have their routing order calculated based on time
 * since their last inbound contact or longest idle time.
 */
export const AgentAvailabilityTimer = {
  TimeSinceLastActivity: "TIME_SINCE_LAST_ACTIVITY",
  TimeSinceLastInbound: "TIME_SINCE_LAST_INBOUND",
} as const;
export type AgentAvailabilityTimer =
  | (typeof AgentAvailabilityTimer)[keyof typeof AgentAvailabilityTimer]
  | (string & {});

export const agentAvailabilityTimerSchema: EnumSchema<AgentAvailabilityTimer> =
  s.enumOf<AgentAvailabilityTimer>(AgentAvailabilityTimer);
