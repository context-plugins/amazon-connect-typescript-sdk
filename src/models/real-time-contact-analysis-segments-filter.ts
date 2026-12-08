import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoriesAttributeFilterSchema,
  type CategoriesAttributeFilter,
} from "./categories-attribute-filter.js";

export type RealTimeContactAnalysisSegmentsFilter = {
  categoriesAttributeFilter?: CategoriesAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const realTimeContactAnalysisSegmentsFilterSchema: Schema<RealTimeContactAnalysisSegmentsFilter> =
  s.object<RealTimeContactAnalysisSegmentsFilter>(
    {
      categoriesAttributeFilter: s.optional(s.lazy(() => categoriesAttributeFilterSchema)),
      _keysMap: {
        categoriesAttributeFilter: "CategoriesAttributeFilter",
      },
    },
    { additionalProperties: s.json() },
  );
