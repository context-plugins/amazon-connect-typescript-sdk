import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceTypeVariantJuscbe = {
  SmsPhoneNumber: "SMS_PHONE_NUMBER",
  InboundEmail: "INBOUND_EMAIL",
  OutboundEmail: "OUTBOUND_EMAIL",
  AnalyticsConnector: "ANALYTICS_CONNECTOR",
  WhatsappMessagingPhoneNumber: "WHATSAPP_MESSAGING_PHONE_NUMBER",
} as const;
export type ResourceTypeVariantJuscbe =
  | (typeof ResourceTypeVariantJuscbe)[keyof typeof ResourceTypeVariantJuscbe]
  | (string & {});

export const resourceTypeVariantJuscbeSchema: EnumSchema<ResourceTypeVariantJuscbe> =
  s.enumOf<ResourceTypeVariantJuscbe>(ResourceTypeVariantJuscbe);
