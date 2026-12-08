import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonTypeDateConditionSchema,
  type ComparisonTypeDateCondition,
} from "./comparison-type-date-condition.js";

export type DateCondition = {
  /** An object to specify the hours of operation override date field. */
  fieldName?: string;
  /** An object to specify the hours of operation override date value. */
  value?: string;
  /** An object to specify the hours of operation override date condition comparisonType. */
  comparisonType?: ComparisonTypeDateCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateConditionSchema: Schema<DateCondition> = s.object<DateCondition>(
  {
    fieldName: s.optional(s.string()),
    value: s.optional(s.string()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeDateConditionSchema)),
    _keysMap: {
      fieldName: "FieldName",
      value: "Value",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
