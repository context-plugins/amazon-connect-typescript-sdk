import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchUpdateCaseErrorEntrySchema,
  type BatchUpdateCaseErrorEntry,
} from "./batch-update-case-error-entry.js";
import {
  batchUpdateCaseSuccessEntrySchema,
  type BatchUpdateCaseSuccessEntry,
} from "./batch-update-case-success-entry.js";

export type BatchUpdateCaseResponse = {
  /** The list of cases that were successfully updated. */
  successfulCases: BatchUpdateCaseSuccessEntry[];
  /**
   * The list of cases that were not updated. Each entry includes an error code and message.
   * Possible error codes include: CASE_NOT_FOUND - No case exists with the specified case ID.
   * VALIDATION_ERROR - The request contains invalid input. CONFLICT - Another operation is in
   * progress on the case, such as a concurrent update or a merge of the case into another case.
   * THROTTLED - The request rate exceeded the allowed limit. ACCESS_DENIED - The caller lacks
   * permission to perform the operation. SERVICE_QUOTA_EXCEEDED - The request exceeded a service
   * quota. DOMAIN_NOT_FOUND - The case domain was deleted whi
   */
  failedCases: BatchUpdateCaseErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateCaseResponseSchema: Schema<BatchUpdateCaseResponse> =
  s.object<BatchUpdateCaseResponse>(
    {
      successfulCases: s.array(s.lazy(() => batchUpdateCaseSuccessEntrySchema)),
      failedCases: s.array(s.lazy(() => batchUpdateCaseErrorEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
