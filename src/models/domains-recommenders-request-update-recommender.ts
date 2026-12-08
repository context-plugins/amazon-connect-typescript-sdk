import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileRecommenderConfigSchema,
  type ProfileRecommenderConfig,
} from "./profile-recommender-config.js";

export type DomainsRecommendersRequestUpdateRecommender = {
  /** The new description to assign to the recommender. */
  description?: string;
  recommenderConfig?: ProfileRecommenderConfig;
  /**
   * The name of a specific recommender version to activate as part of this update (for example, to
   * roll back to a previously trained version).
   */
  recommenderVersionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRecommendersRequestUpdateRecommenderSchema: Schema<DomainsRecommendersRequestUpdateRecommender> =
  s.object<DomainsRecommendersRequestUpdateRecommender>(
    {
      description: s.optional(s.string()),
      recommenderConfig: s.optional(s.lazy(() => profileRecommenderConfigSchema)),
      recommenderVersionName: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        recommenderConfig: "RecommenderConfig",
        recommenderVersionName: "RecommenderVersionName",
      },
    },
    { additionalProperties: s.json() },
  );
