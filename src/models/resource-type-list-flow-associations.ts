import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceTypeListFlowAssociations = {
  WhatsappMessagingPhoneNumber: "WHATSAPP_MESSAGING_PHONE_NUMBER",
  VoicePhoneNumber: "VOICE_PHONE_NUMBER",
  InboundEmail: "INBOUND_EMAIL",
  OutboundEmail: "OUTBOUND_EMAIL",
  AnalyticsConnector: "ANALYTICS_CONNECTOR",
} as const;
export type ResourceTypeListFlowAssociations =
  | (typeof ResourceTypeListFlowAssociations)[keyof typeof ResourceTypeListFlowAssociations]
  | (string & {});

export const resourceTypeListFlowAssociationsSchema: EnumSchema<ResourceTypeListFlowAssociations> =
  s.enumOf<ResourceTypeListFlowAssociations>(ResourceTypeListFlowAssociations);
