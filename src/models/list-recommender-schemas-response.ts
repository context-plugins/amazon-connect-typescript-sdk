import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommenderSchemaSummarySchema,
  type RecommenderSchemaSummary,
} from "./recommender-schema-summary.js";

export type ListRecommenderSchemasResponse = {
  /**
   * A token to retrieve the next page of results. Null if there are no more results to retrieve.
   */
  nextToken?: string;
  /** A list of recommender schemas and their properties in the specified domain. */
  recommenderSchemas?: RecommenderSchemaSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRecommenderSchemasResponseSchema: Schema<ListRecommenderSchemasResponse> =
  s.object<ListRecommenderSchemasResponse>(
    {
      nextToken: s.optional(s.string()),
      recommenderSchemas: s.optional(s.array(s.lazy(() => recommenderSchemaSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        recommenderSchemas: "RecommenderSchemas",
      },
    },
    { additionalProperties: s.json() },
  );
