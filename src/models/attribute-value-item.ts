import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributeValueItem = {
  /** An individual value belonging to the given attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueItemSchema: Schema<AttributeValueItem> = s.object<AttributeValueItem>(
  {
    value: s.optional(s.string()),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
