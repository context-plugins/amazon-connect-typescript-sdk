import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommenderFilterSummarySchema,
  type RecommenderFilterSummary,
} from "./recommender-filter-summary.js";

export type ListRecommenderFiltersResponse = {
  /**
   * A token to retrieve the next page of results. Null if there are no more results to retrieve.
   */
  nextToken?: string;
  /** A list of recommender filters and their properties in the specified domain. */
  recommenderFilters?: RecommenderFilterSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommenderFiltersResponseSchema: Schema<ListRecommenderFiltersResponse> =
  s.object<ListRecommenderFiltersResponse>(
    {
      nextToken: s.optional(s.string()),
      recommenderFilters: s.optional(s.array(s.lazy(() => recommenderFilterSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        recommenderFilters: "RecommenderFilters",
      },
    },
    { additionalProperties: s.json() },
  );
