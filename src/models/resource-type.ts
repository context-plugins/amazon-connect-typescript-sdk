import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** A valid resource type. */
export const ResourceType = {
  SmsPhoneNumber: "SMS_PHONE_NUMBER",
  InboundEmail: "INBOUND_EMAIL",
  OutboundEmail: "OUTBOUND_EMAIL",
  AnalyticsConnector: "ANALYTICS_CONNECTOR",
  WhatsappMessagingPhoneNumber: "WHATSAPP_MESSAGING_PHONE_NUMBER",
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType] | (string & {});

export const resourceTypeSchema: EnumSchema<ResourceType> = s.enumOf<ResourceType>(ResourceType);
