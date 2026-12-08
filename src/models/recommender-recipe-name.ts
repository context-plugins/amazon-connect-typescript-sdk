import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the recipe used by the recommender to generate recommendations. */
export const RecommenderRecipeName = {
  RecommendedForYou: "recommended-for-you",
  SimilarItems: "similar-items",
  FrequentlyPairedItems: "frequently-paired-items",
  PopularItems: "popular-items",
  TrendingNow: "trending-now",
  PersonalizedRanking: "personalized-ranking",
} as const;
export type RecommenderRecipeName =
  | (typeof RecommenderRecipeName)[keyof typeof RecommenderRecipeName]
  | (string & {});

export const recommenderRecipeNameSchema: EnumSchema<RecommenderRecipeName> =
  s.enumOf<RecommenderRecipeName>(RecommenderRecipeName);
