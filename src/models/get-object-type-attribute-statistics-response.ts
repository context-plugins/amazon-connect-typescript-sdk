import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getObjectTypeAttributeStatisticsStatsSchema,
  type GetObjectTypeAttributeStatisticsStats,
} from "./get-object-type-attribute-statistics-stats.js";

export type GetObjectTypeAttributeStatisticsResponse = {
  statistics: GetObjectTypeAttributeStatisticsStats;
  /** Time when this statistics was calculated. */
  calculatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getObjectTypeAttributeStatisticsResponseSchema: Schema<GetObjectTypeAttributeStatisticsResponse> =
  s.object<GetObjectTypeAttributeStatisticsResponse>(
    {
      statistics: getObjectTypeAttributeStatisticsStatsSchema,
      calculatedAt: s.dateTime(),
      _keysMap: {
        statistics: "Statistics",
        calculatedAt: "CalculatedAt",
      },
    },
    { additionalProperties: s.json() },
  );
