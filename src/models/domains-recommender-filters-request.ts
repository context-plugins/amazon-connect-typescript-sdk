import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsRecommenderFiltersRequest = {
  /** The filter expression that defines which items to include or exclude from recommendations. */
  recommenderFilterExpression: string;
  /**
   * The name of the recommender schema to use for this recommender filter. If not specified, the
   * default schema is used.
   */
  recommenderSchemaName?: string;
  /** A description of the recommender filter. */
  description?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRecommenderFiltersRequestSchema: Schema<DomainsRecommenderFiltersRequest> =
  s.object<DomainsRecommenderFiltersRequest>(
    {
      recommenderFilterExpression: s.string(),
      recommenderSchemaName: s.optional(s.string()),
      description: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderFilterExpression: "RecommenderFilterExpression",
        recommenderSchemaName: "RecommenderSchemaName",
        description: "Description",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
