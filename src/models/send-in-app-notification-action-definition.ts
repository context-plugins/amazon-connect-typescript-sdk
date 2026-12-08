import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  notificationRecipientTypeSchema,
  type NotificationRecipientType,
} from "./notification-recipient-type.js";
import {
  priorityAmazonConnectServiceRulesApiSchema,
  type PriorityAmazonConnectServiceRulesApi,
} from "./priority-amazon-connect-service-rules-api.js";

export type SendInAppNotificationActionDefinition = {
  /**
   * Notification content. Supports variable injection. For more information, see JSONPath reference
   * in the Connect Customer Administrators Guide.
   */
  content: Record<string, string>;
  recipient: NotificationRecipientType;
  exclusion?: NotificationRecipientType;
  /** Notification priority. */
  priority?: PriorityAmazonConnectServiceRulesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendInAppNotificationActionDefinitionSchema: Schema<SendInAppNotificationActionDefinition> =
  s.object<SendInAppNotificationActionDefinition>(
    {
      content: s.record(s.string(), s.string()),
      recipient: notificationRecipientTypeSchema,
      exclusion: s.optional(s.lazy(() => notificationRecipientTypeSchema)),
      priority: s.optional(s.lazy(() => priorityAmazonConnectServiceRulesApiSchema)),
      _keysMap: {
        content: "Content",
        recipient: "Recipient",
        exclusion: "Exclusion",
        priority: "Priority",
      },
    },
    { additionalProperties: s.json() },
  );
