import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListObjectTypeAttributeValuesItem = {
  /** The actual value of the object type attribute. */
  value: string;
  /** The timestamp of when the object type attribute value was most recently updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listObjectTypeAttributeValuesItemSchema: Schema<ListObjectTypeAttributeValuesItem> =
  s.object<ListObjectTypeAttributeValuesItem>(
    {
      value: s.string(),
      lastUpdatedAt: s.dateTime(),
      _keysMap: {
        value: "Value",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
