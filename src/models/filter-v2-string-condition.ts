import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  comparisonFilterV2StringConditionSchema,
  type ComparisonFilterV2StringCondition,
} from "./comparison-filter-v2-string-condition.js";

export type FilterV2StringCondition = {
  /** The string condition. */
  comparison?: ComparisonFilterV2StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterV2StringConditionSchema: Schema<FilterV2StringCondition> =
  s.object<FilterV2StringCondition>(
    {
      comparison: s.optional(s.lazy(() => comparisonFilterV2StringConditionSchema)),
      _keysMap: {
        comparison: "Comparison",
      },
    },
    { additionalProperties: s.json() },
  );
