import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentAvailabilityTimerSchema, type AgentAvailabilityTimer } from "./agent-availability-timer.js";

export type RoutingProfilesAgentAvailabilityTimerRequest = {
  /**
   * Whether agents with this routing profile will have their routing order calculated based on time
   * since their last inbound contact or longest idle time.
   */
  agentAvailabilityTimer: AgentAvailabilityTimer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesAgentAvailabilityTimerRequestSchema: Schema<RoutingProfilesAgentAvailabilityTimerRequest> =
  s.object<RoutingProfilesAgentAvailabilityTimerRequest>(
    {
      agentAvailabilityTimer: agentAvailabilityTimerSchema,
      _keysMap: {
        agentAvailabilityTimer: "AgentAvailabilityTimer",
      },
    },
    { additionalProperties: s.json() },
  );
