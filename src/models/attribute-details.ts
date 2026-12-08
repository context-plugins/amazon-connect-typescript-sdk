import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeItemSchema, type AttributeItem } from "./attribute-item.js";

export type AttributeDetails = {
  /** A list of attribute items specified in the mathematical expression. */
  attributes: AttributeItem[];
  /**
   * Mathematical expression that is performed on attribute items provided in the attribute list.
   * Each element in the expression should follow the structure of
   * \"{ObjectTypeName.AttributeName}\".
   */
  expression: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeDetailsSchema: Schema<AttributeDetails> = s.object<AttributeDetails>(
  {
    attributes: s.array(s.lazy(() => attributeItemSchema)),
    expression: s.string(),
    _keysMap: {
      attributes: "Attributes",
      expression: "Expression",
    },
  },
  { additionalProperties: s.json() },
);
