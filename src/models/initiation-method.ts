import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates how the contact was initiated. */
export const InitiationMethod = {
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
export type InitiationMethod = (typeof InitiationMethod)[keyof typeof InitiationMethod] | (string & {});

export const initiationMethodSchema: EnumSchema<InitiationMethod> =
  s.enumOf<InitiationMethod>(InitiationMethod);
