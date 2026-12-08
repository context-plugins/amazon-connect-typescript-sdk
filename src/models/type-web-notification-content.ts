import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of web notification to send. */
export const TypeWebNotificationContent = {
  WidgetView: "WIDGET_VIEW",
  WidgetAction: "WIDGET_ACTION",
} as const;
export type TypeWebNotificationContent =
  | (typeof TypeWebNotificationContent)[keyof typeof TypeWebNotificationContent]
  | (string & {});

export const typeWebNotificationContentSchema: EnumSchema<TypeWebNotificationContent> =
  s.enumOf<TypeWebNotificationContent>(TypeWebNotificationContent);
