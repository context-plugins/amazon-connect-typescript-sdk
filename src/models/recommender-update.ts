import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  profileRecommenderConfigSchema,
  type ProfileRecommenderConfig,
} from "./profile-recommender-config.js";
import { statusRecommenderUpdateSchema, type StatusRecommenderUpdate } from "./status-recommender-update.js";

export type RecommenderUpdate = {
  recommenderConfig?: ProfileRecommenderConfig;
  /** The current status of the recommender update operation. */
  status?: StatusRecommenderUpdate;
  /** The timestamp when this recommender update was initiated. */
  createdAt?: Date;
  /** The timestamp of when the recommender was edited. */
  lastUpdatedAt?: Date;
  /** If the update operation failed, provides the reason for the failure. */
  failureReason?: string;
  /** The name of the recommender version associated with this update operation. */
  recommenderVersionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderUpdateSchema: Schema<RecommenderUpdate> = s.object<RecommenderUpdate>(
  {
    recommenderConfig: s.optional(s.lazy(() => profileRecommenderConfigSchema)),
    status: s.optional(s.lazy(() => statusRecommenderUpdateSchema)),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    failureReason: s.optional(s.string()),
    recommenderVersionName: s.optional(s.string()),
    _keysMap: {
      recommenderConfig: "RecommenderConfig",
      status: "Status",
      createdAt: "CreatedAt",
      lastUpdatedAt: "LastUpdatedAt",
      failureReason: "FailureReason",
      recommenderVersionName: "RecommenderVersionName",
    },
  },
  { additionalProperties: s.json() },
);
