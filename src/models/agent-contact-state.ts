import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the contact. When AgentContactState is set to CONNECTED_ONHOLD, StateStartTimestamp
 * is not changed. Instead, StateStartTimestamp reflects the time the contact was CONNECTED to the
 * agent.
 */
export const AgentContactState = {
  Incoming: "INCOMING",
  Pending: "PENDING",
  Connecting: "CONNECTING",
  Connected: "CONNECTED",
  ConnectedOnhold: "CONNECTED_ONHOLD",
  Missed: "MISSED",
  Error: "ERROR",
  Ended: "ENDED",
  Rejected: "REJECTED",
} as const;
export type AgentContactState = (typeof AgentContactState)[keyof typeof AgentContactState] | (string & {});

export const agentContactStateSchema: EnumSchema<AgentContactState> =
  s.enumOf<AgentContactState>(AgentContactState);
