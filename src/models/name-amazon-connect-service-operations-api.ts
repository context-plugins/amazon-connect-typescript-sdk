import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the recommender recipe. */
export const NameAmazonConnectServiceOperationsApi = {
  RecommendedForYou: "recommended-for-you",
  SimilarItems: "similar-items",
  FrequentlyPairedItems: "frequently-paired-items",
  PopularItems: "popular-items",
  TrendingNow: "trending-now",
  PersonalizedRanking: "personalized-ranking",
} as const;
export type NameAmazonConnectServiceOperationsApi =
  | (typeof NameAmazonConnectServiceOperationsApi)[keyof typeof NameAmazonConnectServiceOperationsApi]
  | (string & {});

export const nameAmazonConnectServiceOperationsApiSchema: EnumSchema<NameAmazonConnectServiceOperationsApi> =
  s.enumOf<NameAmazonConnectServiceOperationsApi>(NameAmazonConnectServiceOperationsApi);
