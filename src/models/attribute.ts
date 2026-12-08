import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeTypeSchema, type AttributeType } from "./attribute-type.js";

export type Attribute = {
  /** The type of attribute. */
  attributeType?: AttributeType;
  /** The value of the attribute. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSchema: Schema<Attribute> = s.object<Attribute>(
  {
    attributeType: s.optional(s.lazy(() => attributeTypeSchema)),
    value: s.optional(s.string()),
    _keysMap: {
      attributeType: "AttributeType",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
