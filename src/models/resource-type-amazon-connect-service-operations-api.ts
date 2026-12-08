import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource association. */
export const ResourceTypeAmazonConnectServiceOperationsApi = {
  WhatsappMessagingPhoneNumber: "WHATSAPP_MESSAGING_PHONE_NUMBER",
  VoicePhoneNumber: "VOICE_PHONE_NUMBER",
  InboundEmail: "INBOUND_EMAIL",
  OutboundEmail: "OUTBOUND_EMAIL",
  AnalyticsConnector: "ANALYTICS_CONNECTOR",
} as const;
export type ResourceTypeAmazonConnectServiceOperationsApi =
  | (typeof ResourceTypeAmazonConnectServiceOperationsApi)[keyof typeof ResourceTypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const resourceTypeAmazonConnectServiceOperationsApiSchema: EnumSchema<ResourceTypeAmazonConnectServiceOperationsApi> =
  s.enumOf<ResourceTypeAmazonConnectServiceOperationsApi>(ResourceTypeAmazonConnectServiceOperationsApi);
