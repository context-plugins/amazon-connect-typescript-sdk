import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobProgress = {
  /**
   * Shows the completed percentage of enrollment or registration requests listed in the input file.
   */
  percentComplete?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobProgressSchema: Schema<JobProgress> = s.object<JobProgress>(
  {
    percentComplete: s.optional(s.int()),
    _keysMap: {
      percentComplete: "PercentComplete",
    },
  },
  { additionalProperties: s.json() },
);
