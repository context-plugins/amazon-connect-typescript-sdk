import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webNotificationContextSchema, type WebNotificationContext } from "./web-notification-context.js";

export type ChannelContext = {
  webNotificationContext?: WebNotificationContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const channelContextSchema: Schema<ChannelContext> = s.object<ChannelContext>(
  {
    webNotificationContext: s.optional(s.lazy(() => webNotificationContextSchema)),
  },
  { additionalProperties: s.json() },
);
