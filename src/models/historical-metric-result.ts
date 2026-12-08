import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionsSchema, type Dimensions } from "./dimensions.js";
import { historicalMetricDataSchema, type HistoricalMetricData } from "./historical-metric-data.js";

export type HistoricalMetricResult = {
  dimensions?: Dimensions;
  /** The set of metrics. */
  collections?: HistoricalMetricData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalMetricResultSchema: Schema<HistoricalMetricResult> = s.object<HistoricalMetricResult>(
  {
    dimensions: s.optional(s.lazy(() => dimensionsSchema)),
    collections: s.optional(s.array(s.lazy(() => historicalMetricDataSchema))),
    _keysMap: {
      dimensions: "Dimensions",
      collections: "Collections",
    },
  },
  { additionalProperties: s.json() },
);
