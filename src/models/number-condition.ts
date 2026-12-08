import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonTypeNumberConditionSchema,
  type ComparisonTypeNumberCondition,
} from "./comparison-type-number-condition.js";

export type NumberCondition = {
  /** The name of the field in the number condition. */
  fieldName?: string;
  /** The minValue to be used while evaluating the number condition. */
  minValue?: number;
  /** The maxValue to be used while evaluating the number condition. */
  maxValue?: number;
  /** The type of comparison to be made when evaluating the number condition. */
  comparisonType?: ComparisonTypeNumberCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numberConditionSchema: Schema<NumberCondition> = s.object<NumberCondition>(
  {
    fieldName: s.optional(s.string()),
    minValue: s.optional(s.int()),
    maxValue: s.optional(s.int()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeNumberConditionSchema)),
    _keysMap: {
      fieldName: "FieldName",
      minValue: "MinValue",
      maxValue: "MaxValue",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
