import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebNotificationContext = {
  sessionId?: string;
  browserId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webNotificationContextSchema: Schema<WebNotificationContext> = s.object<WebNotificationContext>(
  {
    sessionId: s.optional(s.string()),
    browserId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
