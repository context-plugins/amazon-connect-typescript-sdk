import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ContactFlowTypeListContactFlows = {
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
export type ContactFlowTypeListContactFlows =
  | (typeof ContactFlowTypeListContactFlows)[keyof typeof ContactFlowTypeListContactFlows]
  | (string & {});

export const contactFlowTypeListContactFlowsSchema: EnumSchema<ContactFlowTypeListContactFlows> =
  s.enumOf<ContactFlowTypeListContactFlows>(ContactFlowTypeListContactFlows);
