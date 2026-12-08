import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  primaryAttributeAccessControlConfigurationItemSchema,
  type PrimaryAttributeAccessControlConfigurationItem,
} from "./primary-attribute-access-control-configuration-item.js";

export type DataTableAccessControlConfiguration = {
  primaryAttributeAccessControlConfiguration?: PrimaryAttributeAccessControlConfigurationItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableAccessControlConfigurationSchema: Schema<DataTableAccessControlConfiguration> =
  s.object<DataTableAccessControlConfiguration>(
    {
      primaryAttributeAccessControlConfiguration: s.optional(
        s.lazy(() => primaryAttributeAccessControlConfigurationItemSchema),
      ),
      _keysMap: {
        primaryAttributeAccessControlConfiguration: "PrimaryAttributeAccessControlConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
