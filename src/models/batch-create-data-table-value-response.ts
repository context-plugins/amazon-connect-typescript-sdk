import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateDataTableValueFailureResultSchema,
  type BatchCreateDataTableValueFailureResult,
} from "./batch-create-data-table-value-failure-result.js";
import {
  batchCreateDataTableValueSuccessResultSchema,
  type BatchCreateDataTableValueSuccessResult,
} from "./batch-create-data-table-value-success-result.js";

export type BatchCreateDataTableValueResponse = {
  /** A list of successfully created values with their identifiers and lock versions. */
  successful: BatchCreateDataTableValueSuccessResult[];
  /**
   * A list of values that failed to be created with error messages explaining the failure reason.
   */
  failed: BatchCreateDataTableValueFailureResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateDataTableValueResponseSchema: Schema<BatchCreateDataTableValueResponse> =
  s.object<BatchCreateDataTableValueResponse>(
    {
      successful: s.array(s.lazy(() => batchCreateDataTableValueSuccessResultSchema)),
      failed: s.array(s.lazy(() => batchCreateDataTableValueFailureResultSchema)),
      _keysMap: {
        successful: "Successful",
        failed: "Failed",
      },
    },
    { additionalProperties: s.json() },
  );
