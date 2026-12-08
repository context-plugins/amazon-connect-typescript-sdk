import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRecommenderFilterSummarySchema,
  type StatusRecommenderFilterSummary,
} from "./status-recommender-filter-summary.js";

export type RecommenderFilterSummary = {
  /** The name of the recommender filter. */
  recommenderFilterName?: string;
  /** The name of the recommender schema associated with this recommender filter. */
  recommenderSchemaName?: string;
  /** The filter expression that defines which items to include or exclude from recommendations. */
  recommenderFilterExpression?: string;
  /** The timestamp when the recommender filter was created. */
  createdAt?: Date;
  /** A description of the recommender filter's purpose and characteristics. */
  description?: string;
  /** The current operational status of the recommender filter. */
  status?: StatusRecommenderFilterSummary;
  /** If the recommender filter is in a failed state, provides the reason for the failure. */
  failureReason?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderFilterSummarySchema: Schema<RecommenderFilterSummary> =
  s.object<RecommenderFilterSummary>(
    {
      recommenderFilterName: s.optional(s.string()),
      recommenderSchemaName: s.optional(s.string()),
      recommenderFilterExpression: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusRecommenderFilterSummarySchema)),
      failureReason: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderFilterName: "RecommenderFilterName",
        recommenderSchemaName: "RecommenderSchemaName",
        recommenderFilterExpression: "RecommenderFilterExpression",
        createdAt: "CreatedAt",
        description: "Description",
        status: "Status",
        failureReason: "FailureReason",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
