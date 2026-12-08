import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentAttributesSchema, type ContentAttributes } from "./content-attributes.js";
import {
  typeWebNotificationContentSchema,
  type TypeWebNotificationContent,
} from "./type-web-notification-content.js";

export type WebNotificationContent = {
  /** The type of web notification to send. */
  type: TypeWebNotificationContent;
  /** The Amazon Resource Name (ARN) of the view to render for the notification. */
  viewArn?: string;
  attributes?: ContentAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webNotificationContentSchema: Schema<WebNotificationContent> = s.object<WebNotificationContent>(
  {
    type: typeWebNotificationContentSchema,
    viewArn: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => contentAttributesSchema)),
    _keysMap: {
      type: "Type",
      viewArn: "ViewArn",
      attributes: "Attributes",
    },
  },
  { additionalProperties: s.json() },
);
