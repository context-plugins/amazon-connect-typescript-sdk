import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDescribeDataTableValueFailureResultSchema,
  type BatchDescribeDataTableValueFailureResult,
} from "./batch-describe-data-table-value-failure-result.js";
import {
  batchDescribeDataTableValueSuccessResultSchema,
  type BatchDescribeDataTableValueSuccessResult,
} from "./batch-describe-data-table-value-success-result.js";

export type BatchDescribeDataTableValueResponse = {
  /**
   * A list of successfully retrieved values with their data, metadata, and lock version
   * information.
   */
  successful: BatchDescribeDataTableValueSuccessResult[];
  /**
   * A list of values that failed to be retrieved with error messages explaining the failure reason.
   */
  failed: BatchDescribeDataTableValueFailureResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeDataTableValueResponseSchema: Schema<BatchDescribeDataTableValueResponse> =
  s.object<BatchDescribeDataTableValueResponse>(
    {
      successful: s.array(s.lazy(() => batchDescribeDataTableValueSuccessResultSchema)),
      failed: s.array(s.lazy(() => batchDescribeDataTableValueFailureResultSchema)),
      _keysMap: {
        successful: "Successful",
        failed: "Failed",
      },
    },
    { additionalProperties: s.json() },
  );
