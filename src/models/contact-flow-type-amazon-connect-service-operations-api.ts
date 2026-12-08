import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contact flow type of the contact flow type condition. */
export const ContactFlowTypeAmazonConnectServiceOperationsApi = {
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
export type ContactFlowTypeAmazonConnectServiceOperationsApi =
  | (typeof ContactFlowTypeAmazonConnectServiceOperationsApi)[keyof typeof ContactFlowTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const contactFlowTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<ContactFlowTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<ContactFlowTypeAmazonConnectServiceOperationsApi>(
    ContactFlowTypeAmazonConnectServiceOperationsApi,
  );
