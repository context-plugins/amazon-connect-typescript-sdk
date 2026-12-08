import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrimaryValueResponse = {
  /** The value's attribute name. */
  attributeName?: string;
  /** The value's attribute ID. */
  attributeId?: string;
  /** The value's value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const primaryValueResponseSchema: Schema<PrimaryValueResponse> = s.object<PrimaryValueResponse>(
  {
    attributeName: s.optional(s.string()),
    attributeId: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      attributeName: "AttributeName",
      attributeId: "AttributeId",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
