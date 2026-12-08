import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobStats = {
  /** The number of profiles reviewed. */
  numberOfProfilesReviewed?: number;
  /** The number of matches found. */
  numberOfMatchesFound?: number;
  /** The number of merges completed. */
  numberOfMergesDone?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobStatsSchema: Schema<JobStats> = s.object<JobStats>(
  {
    numberOfProfilesReviewed: s.optional(s.int()),
    numberOfMatchesFound: s.optional(s.int()),
    numberOfMergesDone: s.optional(s.int()),
    _keysMap: {
      numberOfProfilesReviewed: "NumberOfProfilesReviewed",
      numberOfMatchesFound: "NumberOfMatchesFound",
      numberOfMergesDone: "NumberOfMergesDone",
    },
  },
  { additionalProperties: s.json() },
);
