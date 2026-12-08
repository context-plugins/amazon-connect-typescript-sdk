import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";

export type ObjectAttribute = {
  /** An attribute contained within a source object. */
  source?: string;
  /** A field defined within an object type. */
  fieldName?: string;
  /** The operator used to compare an attribute against a list of values. */
  comparisonOperator: ComparisonOperator;
  /** A list of attribute values used for comparison. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const objectAttributeSchema: Schema<ObjectAttribute> = s.object<ObjectAttribute>(
  {
    source: s.optional(s.string()),
    fieldName: s.optional(s.string()),
    comparisonOperator: comparisonOperatorSchema,
    values: s.array(s.string()),
    _keysMap: {
      source: "Source",
      fieldName: "FieldName",
      comparisonOperator: "ComparisonOperator",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
