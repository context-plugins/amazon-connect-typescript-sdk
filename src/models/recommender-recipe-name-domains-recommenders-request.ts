import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the recommeder recipe. */
export const RecommenderRecipeNameDomainsRecommendersRequest = {
  RecommendedForYou: "recommended-for-you",
  SimilarItems: "similar-items",
  FrequentlyPairedItems: "frequently-paired-items",
  PopularItems: "popular-items",
  TrendingNow: "trending-now",
  PersonalizedRanking: "personalized-ranking",
} as const;
export type RecommenderRecipeNameDomainsRecommendersRequest =
  | (typeof RecommenderRecipeNameDomainsRecommendersRequest)[keyof typeof RecommenderRecipeNameDomainsRecommendersRequest]
  | (string & {});

export const recommenderRecipeNameDomainsRecommendersRequestSchema: EnumSchema<RecommenderRecipeNameDomainsRecommendersRequest> =
  s.enumOf<RecommenderRecipeNameDomainsRecommendersRequest>(RecommenderRecipeNameDomainsRecommendersRequest);
