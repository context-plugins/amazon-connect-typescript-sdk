import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  recommendationDiversityConfigSchema,
  type RecommendationDiversityConfig,
} from "./recommendation-diversity-config.js";
import { recommendationMetadataSchema, type RecommendationMetadata } from "./recommendation-metadata.js";
import { recommenderSchema, type Recommender } from "./recommender.js";

export type DomainsRecommendationsRequest = {
  /**
   * A searchable identifier of a customer profile. You can use a predefined key, such as
   * _profileId, _phone, or _email, or a custom-defined key.
   */
  keyName: string;
  /** A list of key values. Provide one value for each field of the search key. */
  keyValues: string[];
  recommender: Recommender;
  /**
   * A list of item IDs to rank for the user. Use this when you want to re-rank a specific set of
   * items rather than getting recommendations from the full item catalog. Required for
   * personalized-ranking use cases.
   */
  candidateIds?: string[];
  /**
   * The contextual metadata used to provide dynamic runtime information to tailor recommendations.
   */
  context?: Record<string, string>;
  diversity?: RecommendationDiversityConfig;
  metadata?: RecommendationMetadata;
  /** The maximum number of recommendations to return. The default value is 5. */
  maxRecommendations?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRecommendationsRequestSchema: Schema<DomainsRecommendationsRequest> =
  s.object<DomainsRecommendationsRequest>(
    {
      keyName: s.string(),
      keyValues: s.array(s.string()),
      recommender: recommenderSchema,
      candidateIds: s.optional(s.array(s.string())),
      context: s.optional(s.record(s.string(), s.string())),
      diversity: s.optional(s.lazy(() => recommendationDiversityConfigSchema)),
      metadata: s.optional(s.lazy(() => recommendationMetadataSchema)),
      maxRecommendations: s.optional(s.int()),
      _keysMap: {
        keyName: "KeyName",
        keyValues: "KeyValues",
        recommender: "Recommender",
        candidateIds: "CandidateIds",
        context: "Context",
        diversity: "Diversity",
        metadata: "Metadata",
        maxRecommendations: "MaxRecommendations",
      },
    },
    { additionalProperties: s.json() },
  );
