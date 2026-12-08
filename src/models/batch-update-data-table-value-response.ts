import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateDataTableValueFailureResultSchema,
  type BatchUpdateDataTableValueFailureResult,
} from "./batch-update-data-table-value-failure-result.js";
import {
  batchUpdateDataTableValueSuccessResultSchema,
  type BatchUpdateDataTableValueSuccessResult,
} from "./batch-update-data-table-value-success-result.js";

export type BatchUpdateDataTableValueResponse = {
  /** A list of successfully updated values with their new lock versions and identifiers. */
  successful: BatchUpdateDataTableValueSuccessResult[];
  /**
   * A list of values that failed to be updated with error messages explaining the failure reason.
   */
  failed: BatchUpdateDataTableValueFailureResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateDataTableValueResponseSchema: Schema<BatchUpdateDataTableValueResponse> =
  s.object<BatchUpdateDataTableValueResponse>(
    {
      successful: s.array(s.lazy(() => batchUpdateDataTableValueSuccessResultSchema)),
      failed: s.array(s.lazy(() => batchUpdateDataTableValueFailureResultSchema)),
      _keysMap: {
        successful: "Successful",
        failed: "Failed",
      },
    },
    { additionalProperties: s.json() },
  );
