import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileRecommenderConfigSchema,
  type ProfileRecommenderConfig,
} from "./profile-recommender-config.js";
import { recommenderRecipeNameSchema, type RecommenderRecipeName } from "./recommender-recipe-name.js";
import { recommenderUpdateSchema, type RecommenderUpdate } from "./recommender-update.js";
import {
  statusAmazonConnectServiceRecommendersApiSchema,
  type StatusAmazonConnectServiceRecommendersApi,
} from "./status-amazon-connect-service-recommenders-api.js";
import { trainingMetricsSchema, type TrainingMetrics } from "./training-metrics.js";

export type GetRecommenderResponse = {
  /** The name of the recommender. */
  recommenderName: string;
  /** The name of the recipe used by the recommender to generate recommendations. */
  recommenderRecipeName: RecommenderRecipeName;
  /** The name of the recommender schema associated with this recommender. */
  recommenderSchemaName?: string;
  recommenderConfig?: ProfileRecommenderConfig;
  /**
   * A detailed description of the recommender providing information about its purpose and
   * functionality.
   */
  description?: string;
  /**
   * The current status of the recommender, indicating whether it is active, creating, updating, or
   * in another state.
   */
  status?: StatusAmazonConnectServiceRecommendersApi;
  /** The timestamp of when the recommender was edited. */
  lastUpdatedAt?: Date;
  /** The timestamp of when the recommender was created. */
  createdAt?: Date;
  /** If the recommender fails, provides the reason for the failure. */
  failureReason?: string;
  latestRecommenderUpdate?: RecommenderUpdate;
  /**
   * The name of the recommender version currently serving recommendations. Omitted when no active
   * recommender version is set.
   */
  activeRecommenderVersionName?: string;
  /**
   * A set of metrics that provide information about the recommender's training performance and
   * accuracy.
   */
  trainingMetrics?: TrainingMetrics[];
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommenderResponseSchema: Schema<GetRecommenderResponse> = s.object<GetRecommenderResponse>(
  {
    recommenderName: s.string(),
    recommenderRecipeName: recommenderRecipeNameSchema,
    recommenderSchemaName: s.optional(s.string()),
    recommenderConfig: s.optional(s.lazy(() => profileRecommenderConfigSchema)),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceRecommendersApiSchema)),
    lastUpdatedAt: s.optional(s.dateTime()),
    createdAt: s.optional(s.dateTime()),
    failureReason: s.optional(s.string()),
    latestRecommenderUpdate: s.optional(s.lazy(() => recommenderUpdateSchema)),
    activeRecommenderVersionName: s.optional(s.string()),
    trainingMetrics: s.optional(s.array(s.lazy(() => trainingMetricsSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      recommenderName: "RecommenderName",
      recommenderRecipeName: "RecommenderRecipeName",
      recommenderSchemaName: "RecommenderSchemaName",
      recommenderConfig: "RecommenderConfig",
      description: "Description",
      status: "Status",
      lastUpdatedAt: "LastUpdatedAt",
      createdAt: "CreatedAt",
      failureReason: "FailureReason",
      latestRecommenderUpdate: "LatestRecommenderUpdate",
      activeRecommenderVersionName: "ActiveRecommenderVersionName",
      trainingMetrics: "TrainingMetrics",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
