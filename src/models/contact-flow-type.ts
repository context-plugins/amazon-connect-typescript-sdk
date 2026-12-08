import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow. */
export const ContactFlowType = {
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
export type ContactFlowType = (typeof ContactFlowType)[keyof typeof ContactFlowType] | (string & {});

export const contactFlowTypeSchema: EnumSchema<ContactFlowType> = s.enumOf<ContactFlowType>(ContactFlowType);
