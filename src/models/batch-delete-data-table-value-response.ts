import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteDataTableValueFailureResultSchema,
  type BatchDeleteDataTableValueFailureResult,
} from "./batch-delete-data-table-value-failure-result.js";
import {
  batchDeleteDataTableValueSuccessResultSchema,
  type BatchDeleteDataTableValueSuccessResult,
} from "./batch-delete-data-table-value-success-result.js";

export type BatchDeleteDataTableValueResponse = {
  /** A list of successfully deleted values with their identifiers and updated lock versions. */
  successful: BatchDeleteDataTableValueSuccessResult[];
  /**
   * A list of values that failed to be deleted with error messages explaining the failure reason.
   */
  failed: BatchDeleteDataTableValueFailureResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteDataTableValueResponseSchema: Schema<BatchDeleteDataTableValueResponse> =
  s.object<BatchDeleteDataTableValueResponse>(
    {
      successful: s.array(s.lazy(() => batchDeleteDataTableValueSuccessResultSchema)),
      failed: s.array(s.lazy(() => batchDeleteDataTableValueFailureResultSchema)),
      _keysMap: {
        successful: "Successful",
        failed: "Failed",
      },
    },
    { additionalProperties: s.json() },
  );
