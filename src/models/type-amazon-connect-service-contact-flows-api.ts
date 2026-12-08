import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of the flow. For descriptions of the available types, see Choose a flow type in the
 * Connect Customer Administrator Guide.
 */
export const TypeAmazonConnectServiceContactFlowsApi = {
  ContactFlow: "CONTACT_FLOW",
  CustomerQueue: "CUSTOMER_QUEUE",
  CustomerHold: "CUSTOMER_HOLD",
  CustomerWhisper: "CUSTOMER_WHISPER",
  AgentHold: "AGENT_HOLD",
  AgentWhisper: "AGENT_WHISPER",
  OutboundWhisper: "OUTBOUND_WHISPER",
  AgentTransfer: "AGENT_TRANSFER",
  QueueTransfer: "QUEUE_TRANSFER",
  Campaign: "CAMPAIGN",
} as const;
export type TypeAmazonConnectServiceContactFlowsApi =
  | (typeof TypeAmazonConnectServiceContactFlowsApi)[keyof typeof TypeAmazonConnectServiceContactFlowsApi]
  | (string & {});

export const typeAmazonConnectServiceContactFlowsApiSchema: EnumSchema<TypeAmazonConnectServiceContactFlowsApi> =
  s.enumOf<TypeAmazonConnectServiceContactFlowsApi>(TypeAmazonConnectServiceContactFlowsApi);
