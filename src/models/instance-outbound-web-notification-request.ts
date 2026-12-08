import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webNotificationContentSchema, type WebNotificationContent } from "./web-notification-content.js";
import { webNotificationSourceSchema, type WebNotificationSource } from "./web-notification-source.js";
import { widgetDestinationSchema, type WidgetDestination } from "./widget-destination.js";

export type InstanceOutboundWebNotificationRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * A unique identifier for the customer's web browser instance to which the notification is being
   * sent.
   */
  browserId: string;
  /** A unique identifier for the customer's web session to which the notification is being sent. */
  sessionId: string;
  /**
   * The timestamp, in Unix epoch time format, at which the web notification expires. After this
   * time, the notification is no longer delivered to the customer's browser.
   */
  expiresAt: Date;
  source: WebNotificationSource;
  destination: WidgetDestination;
  content: WebNotificationContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceOutboundWebNotificationRequestSchema: Schema<InstanceOutboundWebNotificationRequest> =
  s.object<InstanceOutboundWebNotificationRequest>(
    {
      clientToken: s.optional(s.string()),
      browserId: s.string(),
      sessionId: s.string(),
      expiresAt: s.dateTime(),
      source: webNotificationSourceSchema,
      destination: widgetDestinationSchema,
      content: webNotificationContentSchema,
      _keysMap: {
        clientToken: "ClientToken",
        browserId: "BrowserId",
        sessionId: "SessionId",
        expiresAt: "ExpiresAt",
        source: "Source",
        destination: "Destination",
        content: "Content",
      },
    },
    { additionalProperties: s.json() },
  );
