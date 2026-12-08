import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates how the contact was initiated. CreateContact only supports the following initiation
 * methods. Valid values by channel are: For VOICE: TRANSFER and the subtype connect:ExternalAudio
 * For EMAIL: OUTBOUND | AGENT_REPLY | FLOW For TASK: API The other channels listed below are
 * incorrect. We're working to correct this information.
 */
export const InitiationMethodContactCreateContactRequest = {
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
export type InitiationMethodContactCreateContactRequest =
  | (typeof InitiationMethodContactCreateContactRequest)[keyof typeof InitiationMethodContactCreateContactRequest]
  | (string & {});

export const initiationMethodContactCreateContactRequestSchema: EnumSchema<InitiationMethodContactCreateContactRequest> =
  s.enumOf<InitiationMethodContactCreateContactRequest>(InitiationMethodContactCreateContactRequest);
