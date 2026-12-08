import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether agents with this routing profile will have their routing order calculated based on
 * longest idle time or time since their last inbound contact.
 */
export const AgentAvailabilityTimerRoutingProfilesRequest = {
  TimeSinceLastActivity: "TIME_SINCE_LAST_ACTIVITY",
  TimeSinceLastInbound: "TIME_SINCE_LAST_INBOUND",
} as const;
export type AgentAvailabilityTimerRoutingProfilesRequest =
  | (typeof AgentAvailabilityTimerRoutingProfilesRequest)[keyof typeof AgentAvailabilityTimerRoutingProfilesRequest]
  | (string & {});

export const agentAvailabilityTimerRoutingProfilesRequestSchema: EnumSchema<AgentAvailabilityTimerRoutingProfilesRequest> =
  s.enumOf<AgentAvailabilityTimerRoutingProfilesRequest>(AgentAvailabilityTimerRoutingProfilesRequest);
