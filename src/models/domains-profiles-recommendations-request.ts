import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataConfigSchema, type MetadataConfig } from "./metadata-config.js";
import {
  recommendationDiversityConfigSchema,
  type RecommendationDiversityConfig,
} from "./recommendation-diversity-config.js";
import { recommenderFilterSchema, type RecommenderFilter } from "./recommender-filter.js";
import {
  recommenderPromotionalFilterSchema,
  type RecommenderPromotionalFilter,
} from "./recommender-promotional-filter.js";

export type DomainsProfilesRecommendationsRequest = {
  /** The unique name of the recommender. */
  recommenderName: string;
  /**
   * The contextual metadata used to provide dynamic runtime information to tailor recommendations.
   */
  context?: Record<string, string>;
  /**
   * A list of filters to apply to the returned recommendations. Filters define criteria for
   * including or excluding items from the recommendation results.
   */
  recommenderFilters?: RecommenderFilter[];
  /**
   * A list of promotional filters to apply to the recommendations. Promotional filters allow you to
   * promote specific items within a configurable subset of recommendation results.
   */
  recommenderPromotionalFilters?: RecommenderPromotionalFilter[];
  /**
   * A list of item IDs to rank for the user. Use this when you want to re-rank a specific set of
   * items rather than getting recommendations from the full item catalog. Required for
   * personalized-ranking use cases.
   */
  candidateIds?: string[];
  /** The maximum number of recommendations to return. The default value is 10. */
  maxResults?: number;
  metadataConfig?: MetadataConfig;
  diversityConfig?: RecommendationDiversityConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsProfilesRecommendationsRequestSchema: Schema<DomainsProfilesRecommendationsRequest> =
  s.object<DomainsProfilesRecommendationsRequest>(
    {
      recommenderName: s.string(),
      context: s.optional(s.record(s.string(), s.string())),
      recommenderFilters: s.optional(s.array(s.lazy(() => recommenderFilterSchema))),
      recommenderPromotionalFilters: s.optional(s.array(s.lazy(() => recommenderPromotionalFilterSchema))),
      candidateIds: s.optional(s.array(s.string())),
      maxResults: s.optional(s.int()),
      metadataConfig: s.optional(s.lazy(() => metadataConfigSchema)),
      diversityConfig: s.optional(s.lazy(() => recommendationDiversityConfigSchema)),
      _keysMap: {
        recommenderName: "RecommenderName",
        context: "Context",
        recommenderFilters: "RecommenderFilters",
        recommenderPromotionalFilters: "RecommenderPromotionalFilters",
        candidateIds: "CandidateIds",
        maxResults: "MaxResults",
        metadataConfig: "MetadataConfig",
        diversityConfig: "DiversityConfig",
      },
    },
    { additionalProperties: s.json() },
  );
