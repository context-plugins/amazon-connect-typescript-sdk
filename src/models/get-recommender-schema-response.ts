import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonConnectServiceRecommenderSchemasApiSchema,
  type StatusAmazonConnectServiceRecommenderSchemasApi,
} from "./status-amazon-connect-service-recommender-schemas-api.js";

export type GetRecommenderSchemaResponse = {
  /** The name of the recommender schema. */
  recommenderSchemaName: string;
  /** A map of dataset type to column definitions included in the schema. */
  fields: Record<string, unknown>;
  /** The timestamp of when the recommender schema was created. */
  createdAt: Date;
  /** The status of the recommender schema. */
  status: StatusAmazonConnectServiceRecommenderSchemasApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRecommenderSchemaResponseSchema: Schema<GetRecommenderSchemaResponse> =
  s.object<GetRecommenderSchemaResponse>(
    {
      recommenderSchemaName: s.string(),
      fields: s.record(s.string(), s.unknown()),
      createdAt: s.dateTime(),
      status: statusAmazonConnectServiceRecommenderSchemasApiSchema,
      _keysMap: {
        recommenderSchemaName: "RecommenderSchemaName",
        fields: "Fields",
        createdAt: "CreatedAt",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
