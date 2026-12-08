import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceRecommenderFiltersApiSchema,
  type StatusAmazonConnectServiceRecommenderFiltersApi,
} from "./status-amazon-connect-service-recommender-filters-api.js";

export type GetRecommenderFilterResponse = {
  /** The name of the recommender filter. */
  recommenderFilterName: string;
  /** The filter expression that defines which items to include or exclude from recommendations. */
  recommenderFilterExpression: string;
  /** The name of the recommender schema associated with this recommender filter. */
  recommenderSchemaName?: string;
  /** The timestamp of when the recommender filter was created. */
  createdAt: Date;
  /** The status of the recommender filter. */
  status: StatusAmazonConnectServiceRecommenderFiltersApi;
  /** The description of the recommender filter. */
  description?: string;
  /** If the recommender filter failed, provides the reason for the failure. */
  failureReason?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommenderFilterResponseSchema: Schema<GetRecommenderFilterResponse> =
  s.object<GetRecommenderFilterResponse>(
    {
      recommenderFilterName: s.string(),
      recommenderFilterExpression: s.string(),
      recommenderSchemaName: s.optional(s.string()),
      createdAt: s.dateTime(),
      status: statusAmazonConnectServiceRecommenderFiltersApiSchema,
      description: s.optional(s.string()),
      failureReason: s.optional(s.string()),
      tags: s.record(s.string(), s.string()),
      _keysMap: {
        recommenderFilterName: "RecommenderFilterName",
        recommenderFilterExpression: "RecommenderFilterExpression",
        recommenderSchemaName: "RecommenderSchemaName",
        createdAt: "CreatedAt",
        status: "Status",
        description: "Description",
        failureReason: "FailureReason",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
