import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceRecommenderSchemasApiSchema,
  type StatusAmazonConnectServiceRecommenderSchemasApi,
} from "./status-amazon-connect-service-recommender-schemas-api.js";

export type CreateRecommenderSchemaResponse = {
  /** The Amazon Resource Name (ARN) of the recommender schema. */
  recommenderSchemaArn: string;
  /** The name of the recommender schema. */
  recommenderSchemaName: string;
  /** A map of dataset type to column definitions included in the schema. */
  fields: Record<string, unknown>;
  /** The timestamp of when the recommender schema was created. */
  createdAt: Date;
  /** The status of the recommender schema. */
  status: StatusAmazonConnectServiceRecommenderSchemasApi;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRecommenderSchemaResponseSchema: Schema<CreateRecommenderSchemaResponse> =
  s.object<CreateRecommenderSchemaResponse>(
    {
      recommenderSchemaArn: s.string(),
      recommenderSchemaName: s.string(),
      fields: s.record(s.string(), s.unknown()),
      createdAt: s.dateTime(),
      status: statusAmazonConnectServiceRecommenderSchemasApiSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        recommenderSchemaArn: "RecommenderSchemaArn",
        recommenderSchemaName: "RecommenderSchemaName",
        fields: "Fields",
        createdAt: "CreatedAt",
        status: "Status",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
