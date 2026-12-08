import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonTypeDecimalConditionSchema,
  type ComparisonTypeDecimalCondition,
} from "./comparison-type-decimal-condition.js";

export type DecimalCondition = {
  /** A name of the decimal property to be searched. */
  fieldName?: string;
  /** A minimum value of the decimal property. */
  minValue?: number;
  /** A maximum value of the decimal property. */
  maxValue?: number;
  /** The type of comparison to be made when evaluating the decimal condition. */
  comparisonType?: ComparisonTypeDecimalCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const decimalConditionSchema: Schema<DecimalCondition> = s.object<DecimalCondition>(
  {
    fieldName: s.optional(s.string()),
    minValue: s.optional(s.float64()),
    maxValue: s.optional(s.float64()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeDecimalConditionSchema)),
    _keysMap: {
      fieldName: "FieldName",
      minValue: "MinValue",
      maxValue: "MaxValue",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
