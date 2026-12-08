import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NotificationsRequestUpdateNotificationContent = {
  /**
   * The updated localized content of the notification. A map of locale codes and values. Maximum
   * 500 visible characters per locale.
   */
  content: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationsRequestUpdateNotificationContentSchema: Schema<NotificationsRequestUpdateNotificationContent> =
  s.object<NotificationsRequestUpdateNotificationContent>(
    {
      content: s.record(s.string(), s.string()),
      _keysMap: {
        content: "Content",
      },
    },
    { additionalProperties: s.json() },
  );
