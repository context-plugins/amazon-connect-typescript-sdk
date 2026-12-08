import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  getObjectTypeAttributeStatisticsPercentilesSchema,
  type GetObjectTypeAttributeStatisticsPercentiles,
} from "./get-object-type-attribute-statistics-percentiles.js";

export type GetObjectTypeAttributeStatisticsStats = {
  /** The maximum value found in the attribute dataset. */
  maximum: number;
  /** The minimum value found in the attribute dataset. */
  minimum: number;
  /** The arithmetic mean of the attribute values. */
  average: number;
  /** The standard deviation of the attribute values, measuring their spread around the mean. */
  standardDeviation: number;
  percentiles: GetObjectTypeAttributeStatisticsPercentiles;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getObjectTypeAttributeStatisticsStatsSchema: Schema<GetObjectTypeAttributeStatisticsStats> =
  s.object<GetObjectTypeAttributeStatisticsStats>(
    {
      maximum: s.float64(),
      minimum: s.float64(),
      average: s.float64(),
      standardDeviation: s.float64(),
      percentiles: getObjectTypeAttributeStatisticsPercentilesSchema,
      _keysMap: {
        maximum: "Maximum",
        minimum: "Minimum",
        average: "Average",
        standardDeviation: "StandardDeviation",
        percentiles: "Percentiles",
      },
    },
    { additionalProperties: s.json() },
  );
