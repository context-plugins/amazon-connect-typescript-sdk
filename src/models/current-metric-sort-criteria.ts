import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortByMetricSchema, type SortByMetric } from "./sort-by-metric.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type CurrentMetricSortCriteria = {
  sortByMetric?: SortByMetric;
  /** The way to sort. */
  sortOrder?: SortOrder;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentMetricSortCriteriaSchema: Schema<CurrentMetricSortCriteria> =
  s.object<CurrentMetricSortCriteria>(
    {
      sortByMetric: s.optional(s.lazy(() => sortByMetricSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      _keysMap: {
        sortByMetric: "SortByMetric",
        sortOrder: "SortOrder",
      },
    },
    { additionalProperties: s.json() },
  );
