import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommenderSummarySchema, type RecommenderSummary } from "./recommender-summary.js";

export type ListRecommendersResponse = {
  /**
   * A token to retrieve the next page of results. Null if there are no more results to retrieve.
   */
  nextToken?: string;
  /** A list of recommenders and their properties in the specified domain. */
  recommenders?: RecommenderSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommendersResponseSchema: Schema<ListRecommendersResponse> =
  s.object<ListRecommendersResponse>(
    {
      nextToken: s.optional(s.string()),
      recommenders: s.optional(s.array(s.lazy(() => recommenderSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        recommenders: "Recommenders",
      },
    },
    { additionalProperties: s.json() },
  );
