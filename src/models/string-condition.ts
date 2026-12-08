import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonTypeSchema, type ComparisonType } from "./comparison-type.js";

export type StringCondition = {
  /** The name of the field in the string condition. */
  fieldName?: string;
  /** The value of the string. */
  value?: string;
  /** The type of comparison to be made when evaluating the string condition. */
  comparisonType?: ComparisonType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringConditionSchema: Schema<StringCondition> = s.object<StringCondition>(
  {
    fieldName: s.optional(s.string()),
    value: s.optional(s.string()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeSchema)),
    _keysMap: {
      fieldName: "FieldName",
      value: "Value",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
