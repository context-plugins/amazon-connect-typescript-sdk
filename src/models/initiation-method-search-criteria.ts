import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InitiationMethodSearchCriteria = {
  Inbound: "INBOUND",
  Outbound: "OUTBOUND",
  Transfer: "TRANSFER",
  QueueTransfer: "QUEUE_TRANSFER",
  Callback: "CALLBACK",
  Api: "API",
  Disconnect: "DISCONNECT",
  Monitor: "MONITOR",
  ExternalOutbound: "EXTERNAL_OUTBOUND",
  WebrtcApi: "WEBRTC_API",
  AgentReply: "AGENT_REPLY",
  Flow: "FLOW",
} as const;
export type InitiationMethodSearchCriteria =
  | (typeof InitiationMethodSearchCriteria)[keyof typeof InitiationMethodSearchCriteria]
  | (string & {});

export const initiationMethodSearchCriteriaSchema: EnumSchema<InitiationMethodSearchCriteria> =
  s.enumOf<InitiationMethodSearchCriteria>(InitiationMethodSearchCriteria);
