import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileRecommenderConfigSchema,
  type ProfileRecommenderConfig,
} from "./profile-recommender-config.js";
import {
  recommenderRecipeNameDomainsRecommendersRequestSchema,
  type RecommenderRecipeNameDomainsRecommendersRequest,
} from "./recommender-recipe-name-domains-recommenders-request.js";

export type DomainsRecommendersRequest = {
  /** The name of the recommeder recipe. */
  recommenderRecipeName: RecommenderRecipeNameDomainsRecommendersRequest;
  recommenderConfig?: ProfileRecommenderConfig;
  /** The description of the domain object type. */
  description?: string;
  /**
   * The name of the recommender schema to use for this recommender. If not specified, the default
   * schema is used.
   */
  recommenderSchemaName?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRecommendersRequestSchema: Schema<DomainsRecommendersRequest> =
  s.object<DomainsRecommendersRequest>(
    {
      recommenderRecipeName: recommenderRecipeNameDomainsRecommendersRequestSchema,
      recommenderConfig: s.optional(s.lazy(() => profileRecommenderConfigSchema)),
      description: s.optional(s.string()),
      recommenderSchemaName: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderRecipeName: "RecommenderRecipeName",
        recommenderConfig: "RecommenderConfig",
        description: "Description",
        recommenderSchemaName: "RecommenderSchemaName",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
