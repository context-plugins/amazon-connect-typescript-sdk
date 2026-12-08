import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationRecipientTypeSchema,
  type NotificationRecipientType,
} from "./notification-recipient-type.js";

export type SendNotificationActionDefinition = {
  /** Notification delivery method. @default "EMAIL" */
  deliveryMethod?: "EMAIL";
  /**
   * The subject of the email if the delivery method is EMAIL. Supports variable injection. For more
   * information, see JSONPath reference in the Connect Customer Administrators Guide.
   */
  subject?: string;
  /**
   * Notification content. Supports variable injection. For more information, see JSONPath reference
   * in the Connect Customer Administrators Guide.
   */
  content: string;
  /** Content type format. @default "PLAIN_TEXT" */
  contentType?: "PLAIN_TEXT";
  recipient: NotificationRecipientType;
  exclusion?: NotificationRecipientType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendNotificationActionDefinitionSchema: Schema<SendNotificationActionDefinition> =
  s.object<SendNotificationActionDefinition>(
    {
      deliveryMethod: s.defaulted(s.literal("EMAIL"), "EMAIL"),
      subject: s.optional(s.string()),
      content: s.string(),
      contentType: s.defaulted(s.literal("PLAIN_TEXT"), "PLAIN_TEXT"),
      recipient: notificationRecipientTypeSchema,
      exclusion: s.optional(s.lazy(() => notificationRecipientTypeSchema)),
      _keysMap: {
        deliveryMethod: "DeliveryMethod",
        subject: "Subject",
        content: "Content",
        contentType: "ContentType",
        recipient: "Recipient",
        exclusion: "Exclusion",
      },
    },
    { additionalProperties: s.json() },
  );
