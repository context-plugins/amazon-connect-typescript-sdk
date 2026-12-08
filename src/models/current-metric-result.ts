import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentMetricDataSchema, type CurrentMetricData } from "./current-metric-data.js";
import { dimensionsSchema, type Dimensions } from "./dimensions.js";

export type CurrentMetricResult = {
  dimensions?: Dimensions;
  /** The set of metrics. */
  collections?: CurrentMetricData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const currentMetricResultSchema: Schema<CurrentMetricResult> = s.object<CurrentMetricResult>(
  {
    dimensions: s.optional(s.lazy(() => dimensionsSchema)),
    collections: s.optional(s.array(s.lazy(() => currentMetricDataSchema))),
    _keysMap: {
      dimensions: "Dimensions",
      collections: "Collections",
    },
  },
  { additionalProperties: s.json() },
);
