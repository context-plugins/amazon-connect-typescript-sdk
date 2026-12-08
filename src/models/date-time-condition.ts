import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonTypeDateTimeConditionSchema,
  type ComparisonTypeDateTimeCondition,
} from "./comparison-type-date-time-condition.js";

export type DateTimeCondition = {
  /** A name of the datetime property to be searched */
  fieldName?: string;
  /** A minimum value of the property. */
  minValue?: string;
  /** A maximum value of the property. */
  maxValue?: string;
  /** Datetime property comparison type. */
  comparisonType?: ComparisonTypeDateTimeCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateTimeConditionSchema: Schema<DateTimeCondition> = s.object<DateTimeCondition>(
  {
    fieldName: s.optional(s.string()),
    minValue: s.optional(s.string()),
    maxValue: s.optional(s.string()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeDateTimeConditionSchema)),
    _keysMap: {
      fieldName: "FieldName",
      minValue: "MinValue",
      maxValue: "MaxValue",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
