import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WidgetDestination = {
  /**
   * The identifier of the communication widget that delivers the notification to the customer's
   * browser.
   */
  widgetId: string;
  /**
   * The identifier of the customer profile associated with the browser session that should receive
   * the notification.
   */
  profileId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const widgetDestinationSchema: Schema<WidgetDestination> = s.object<WidgetDestination>(
  {
    widgetId: s.string(),
    profileId: s.string(),
    _keysMap: {
      widgetId: "WidgetId",
      profileId: "ProfileId",
    },
  },
  { additionalProperties: s.json() },
);
