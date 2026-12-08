import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResultsSummary = {
  /** The number of records that were updated during the upload job. */
  updatedRecords?: number;
  /** The number of records that were newly created during the upload job. */
  createdRecords?: number;
  /** The number of records that failed to be processed during the upload job. */
  failedRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultsSummarySchema: Schema<ResultsSummary> = s.object<ResultsSummary>(
  {
    updatedRecords: s.optional(s.int()),
    createdRecords: s.optional(s.int()),
    failedRecords: s.optional(s.int()),
    _keysMap: {
      updatedRecords: "UpdatedRecords",
      createdRecords: "CreatedRecords",
      failedRecords: "FailedRecords",
    },
  },
  { additionalProperties: s.json() },
);
