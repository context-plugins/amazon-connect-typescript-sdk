import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { primaryAttributeValueSchema, type PrimaryAttributeValue } from "./primary-attribute-value.js";

export type PrimaryAttributeAccessControlConfigurationItem = {
  /** The item's primary attribute values. */
  primaryAttributeValues?: PrimaryAttributeValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryAttributeAccessControlConfigurationItemSchema: Schema<PrimaryAttributeAccessControlConfigurationItem> =
  s.object<PrimaryAttributeAccessControlConfigurationItem>(
    {
      primaryAttributeValues: s.optional(s.array(s.lazy(() => primaryAttributeValueSchema))),
      _keysMap: {
        primaryAttributeValues: "PrimaryAttributeValues",
      },
    },
    { additionalProperties: s.json() },
  );
