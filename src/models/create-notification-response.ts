import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNotificationResponse = {
  /** The unique identifier assigned to the created notification. */
  notificationId: string;
  /** The Amazon Resource Name (ARN) of the created notification. */
  notificationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNotificationResponseSchema: Schema<CreateNotificationResponse> =
  s.object<CreateNotificationResponse>(
    {
      notificationId: s.string(),
      notificationArn: s.string(),
      _keysMap: {
        notificationId: "NotificationId",
        notificationArn: "NotificationArn",
      },
    },
    { additionalProperties: s.json() },
  );
