import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetObjectTypeAttributeStatisticsPercentiles = {
  /** The 5th percentile value of the attribute. */
  p5: number;
  /** The 25th percentile value of the attribute. */
  p25: number;
  /** The 50th percentile (median) value of the attribute. */
  p50: number;
  /** The 75th percentile value of the attribute. */
  p75: number;
  /** The 95th percentile value of the attribute. */
  p95: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getObjectTypeAttributeStatisticsPercentilesSchema: Schema<GetObjectTypeAttributeStatisticsPercentiles> =
  s.object<GetObjectTypeAttributeStatisticsPercentiles>(
    {
      p5: s.float64(),
      p25: s.float64(),
      p50: s.float64(),
      p75: s.float64(),
      p95: s.float64(),
      _keysMap: {
        p5: "P5",
        p25: "P25",
        p50: "P50",
        p75: "P75",
        p95: "P95",
      },
    },
    { additionalProperties: s.json() },
  );
