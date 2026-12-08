import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusRecommenderSchemaSummarySchema,
  type StatusRecommenderSchemaSummary,
} from "./status-recommender-schema-summary.js";

export type RecommenderSchemaSummary = {
  /** The name of the recommender schema. */
  recommenderSchemaName: string;
  /** A map of dataset type to column definitions included in the schema. */
  fields: Record<string, unknown>;
  /** The timestamp when the recommender schema was created. */
  createdAt: Date;
  /** The current operational status of the recommender schema. */
  status: StatusRecommenderSchemaSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommenderSchemaSummarySchema: Schema<RecommenderSchemaSummary> =
  s.object<RecommenderSchemaSummary>(
    {
      recommenderSchemaName: s.string(),
      fields: s.record(s.string(), s.unknown()),
      createdAt: s.dateTime(),
      status: statusRecommenderSchemaSummarySchema,
      _keysMap: {
        recommenderSchemaName: "RecommenderSchemaName",
        fields: "Fields",
        createdAt: "CreatedAt",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
