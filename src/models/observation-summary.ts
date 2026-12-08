import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ObservationSummary = {
  /** The total number of observations in the test case. */
  totalObservations?: number;
  /** The number of observations that passed during execution. */
  observationsPassed?: number;
  /** The number of observations that failed during execution. */
  observationsFailed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const observationSummarySchema: Schema<ObservationSummary> = s.object<ObservationSummary>(
  {
    totalObservations: s.optional(s.int()),
    observationsPassed: s.optional(s.int()),
    observationsFailed: s.optional(s.int()),
    _keysMap: {
      totalObservations: "TotalObservations",
      observationsPassed: "ObservationsPassed",
      observationsFailed: "ObservationsFailed",
    },
  },
  { additionalProperties: s.json() },
);
