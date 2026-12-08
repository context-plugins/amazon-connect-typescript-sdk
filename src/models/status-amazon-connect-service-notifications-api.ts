import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new status for the notification. Valid values are READ, UNREAD, and HIDDEN. */
export const StatusAmazonConnectServiceNotificationsApi = {
  Read: "READ",
  Unread: "UNREAD",
  Hidden: "HIDDEN",
} as const;
export type StatusAmazonConnectServiceNotificationsApi =
  | (typeof StatusAmazonConnectServiceNotificationsApi)[keyof typeof StatusAmazonConnectServiceNotificationsApi]
  | (string & {});

export const statusAmazonConnectServiceNotificationsApiSchema: EnumSchema<StatusAmazonConnectServiceNotificationsApi> =
  s.enumOf<StatusAmazonConnectServiceNotificationsApi>(StatusAmazonConnectServiceNotificationsApi);
