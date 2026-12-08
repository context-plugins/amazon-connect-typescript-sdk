import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileRecommenderConfigSchema,
  type ProfileRecommenderConfig,
} from "./profile-recommender-config.js";
import { recipeNameSchema, type RecipeName } from "./recipe-name.js";
import { recommenderUpdateSchema, type RecommenderUpdate } from "./recommender-update.js";
import {
  statusRecommenderSummarySchema,
  type StatusRecommenderSummary,
} from "./status-recommender-summary.js";

export type RecommenderSummary = {
  /** The name of the recommender. */
  recommenderName?: string;
  /** The name of the recipe used by this recommender. */
  recipeName?: RecipeName;
  /** The name of the recommender schema associated with this recommender. */
  recommenderSchemaName?: string;
  recommenderConfig?: ProfileRecommenderConfig;
  /** The timestamp when the recommender was created. */
  createdAt?: Date;
  /** A description of the recommender's purpose and characteristics. */
  description?: string;
  /** The current operational status of the recommender. */
  status?: StatusRecommenderSummary;
  /** The timestamp of when the recommender was edited. */
  lastUpdatedAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** If the recommender is in a failed state, provides the reason for the failure. */
  failureReason?: string;
  latestRecommenderUpdate?: RecommenderUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderSummarySchema: Schema<RecommenderSummary> = s.object<RecommenderSummary>(
  {
    recommenderName: s.optional(s.string()),
    recipeName: s.optional(s.lazy(() => recipeNameSchema)),
    recommenderSchemaName: s.optional(s.string()),
    recommenderConfig: s.optional(s.lazy(() => profileRecommenderConfigSchema)),
    createdAt: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusRecommenderSummarySchema)),
    lastUpdatedAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    failureReason: s.optional(s.string()),
    latestRecommenderUpdate: s.optional(s.lazy(() => recommenderUpdateSchema)),
    _keysMap: {
      recommenderName: "RecommenderName",
      recipeName: "RecipeName",
      recommenderSchemaName: "RecommenderSchemaName",
      recommenderConfig: "RecommenderConfig",
      createdAt: "CreatedAt",
      description: "Description",
      status: "Status",
      lastUpdatedAt: "LastUpdatedAt",
      tags: "Tags",
      failureReason: "FailureReason",
      latestRecommenderUpdate: "LatestRecommenderUpdate",
    },
  },
  { additionalProperties: s.json() },
);
