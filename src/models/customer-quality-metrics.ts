import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioQualityMetricsInfoSchema, type AudioQualityMetricsInfo } from "./audio-quality-metrics-info.js";

export type CustomerQualityMetrics = {
  audio?: AudioQualityMetricsInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customerQualityMetricsSchema: Schema<CustomerQualityMetrics> = s.object<CustomerQualityMetrics>(
  {
    audio: s.optional(s.lazy(() => audioQualityMetricsInfoSchema)),
    _keysMap: {
      audio: "Audio",
    },
  },
  { additionalProperties: s.json() },
);
