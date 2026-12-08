import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrainingMetrics = {
  /** The timestamp when these training metrics were recorded. */
  time?: Date;
  /** A collection of performance metrics and statistics from the training process. */
  metrics?: Record<string, number>;
  /** The name of the recommender version that produced these training metrics. */
  recommenderVersionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trainingMetricsSchema: Schema<TrainingMetrics> = s.object<TrainingMetrics>(
  {
    time: s.optional(s.dateTime()),
    metrics: s.optional(s.record(s.string(), s.float64())),
    recommenderVersionName: s.optional(s.string()),
    _keysMap: {
      time: "Time",
      metrics: "Metrics",
      recommenderVersionName: "RecommenderVersionName",
    },
  },
  { additionalProperties: s.json() },
);
