import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListObjectTypeAttributeItem = {
  /** Name of the attribute. */
  attributeName: string;
  /** When the attribute was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listObjectTypeAttributeItemSchema: Schema<ListObjectTypeAttributeItem> =
  s.object<ListObjectTypeAttributeItem>(
    {
      attributeName: s.string(),
      lastUpdatedAt: s.dateTime(),
      _keysMap: {
        attributeName: "AttributeName",
        lastUpdatedAt: "LastUpdatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
