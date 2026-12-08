import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonTypeBooleanConditionSchema,
  type ComparisonTypeBooleanCondition,
} from "./comparison-type-boolean-condition.js";

export type BooleanCondition = {
  /** A name of the property to be searched. */
  fieldName?: string;
  /** Boolean property comparison type. */
  comparisonType?: ComparisonTypeBooleanCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const booleanConditionSchema: Schema<BooleanCondition> = s.object<BooleanCondition>(
  {
    fieldName: s.optional(s.string()),
    comparisonType: s.optional(s.lazy(() => comparisonTypeBooleanConditionSchema)),
    _keysMap: {
      fieldName: "FieldName",
      comparisonType: "ComparisonType",
    },
  },
  { additionalProperties: s.json() },
);
