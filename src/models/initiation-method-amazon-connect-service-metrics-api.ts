import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How the contact was initiated. */
export const InitiationMethodAmazonConnectServiceMetricsApi = {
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
export type InitiationMethodAmazonConnectServiceMetricsApi =
  | (typeof InitiationMethodAmazonConnectServiceMetricsApi)[keyof typeof InitiationMethodAmazonConnectServiceMetricsApi]
  | (string & {});

export const initiationMethodAmazonConnectServiceMetricsApiSchema: EnumSchema<InitiationMethodAmazonConnectServiceMetricsApi> =
  s.enumOf<InitiationMethodAmazonConnectServiceMetricsApi>(InitiationMethodAmazonConnectServiceMetricsApi);
