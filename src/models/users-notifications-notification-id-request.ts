import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceNotificationsApiSchema,
  type StatusAmazonConnectServiceNotificationsApi,
} from "./status-amazon-connect-service-notifications-api.js";

export type UsersNotificationsNotificationIdRequest = {
  /** The new status for the notification. Valid values are READ, UNREAD, and HIDDEN. */
  status: StatusAmazonConnectServiceNotificationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersNotificationsNotificationIdRequestSchema: Schema<UsersNotificationsNotificationIdRequest> =
  s.object<UsersNotificationsNotificationIdRequest>(
    {
      status: statusAmazonConnectServiceNotificationsApiSchema,
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
