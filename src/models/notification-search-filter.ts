import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  controlPlaneAttributeFilterSchema,
  type ControlPlaneAttributeFilter,
} from "./control-plane-attribute-filter.js";

export type NotificationSearchFilter = {
  attributeFilter?: ControlPlaneAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const notificationSearchFilterSchema: Schema<NotificationSearchFilter> =
  s.object<NotificationSearchFilter>(
    {
      attributeFilter: s.optional(s.lazy(() => controlPlaneAttributeFilterSchema)),
      _keysMap: {
        attributeFilter: "AttributeFilter",
      },
    },
    { additionalProperties: s.json() },
  );
