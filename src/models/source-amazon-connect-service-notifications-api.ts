import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source that created the notification. Valid values are CUSTOMER, RULES, and SYSTEM. */
export const SourceAmazonConnectServiceNotificationsApi = {
  Customer: "CUSTOMER",
  Rules: "RULES",
  System: "SYSTEM",
} as const;
export type SourceAmazonConnectServiceNotificationsApi =
  | (typeof SourceAmazonConnectServiceNotificationsApi)[keyof typeof SourceAmazonConnectServiceNotificationsApi]
  | (string & {});

export const sourceAmazonConnectServiceNotificationsApiSchema: EnumSchema<SourceAmazonConnectServiceNotificationsApi> =
  s.enumOf<SourceAmazonConnectServiceNotificationsApi>(SourceAmazonConnectServiceNotificationsApi);
