import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the recipe used by this recommender. */
export const RecipeName = {
  RecommendedForYou: "recommended-for-you",
  SimilarItems: "similar-items",
  FrequentlyPairedItems: "frequently-paired-items",
  PopularItems: "popular-items",
  TrendingNow: "trending-now",
  PersonalizedRanking: "personalized-ranking",
} as const;
export type RecipeName = (typeof RecipeName)[keyof typeof RecipeName] | (string & {});

export const recipeNameSchema: EnumSchema<RecipeName> = s.enumOf<RecipeName>(RecipeName);
