import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateRelatedItemErrorEntrySchema,
  type BatchCreateRelatedItemErrorEntry,
} from "./batch-create-related-item-error-entry.js";
import {
  batchCreateRelatedItemSuccessEntrySchema,
  type BatchCreateRelatedItemSuccessEntry,
} from "./batch-create-related-item-success-entry.js";

export type BatchCreateRelatedItemResponse = {
  /** The list of related items that were successfully created and associated with their cases. */
  successfulItems: BatchCreateRelatedItemSuccessEntry[];
  /**
   * The list of related items that were not created. Each entry includes an error code and message.
   * Possible error codes include: CASE_NOT_FOUND - No case exists with the specified case ID.
   * VALIDATION_ERROR - The request contains invalid input. CONFLICT - Another operation is in
   * progress on the case, such as a concurrent update or a merge of the case into another case.
   * THROTTLED - The request rate exceeded the allowed limit. ACCESS_DENIED - The caller lacks
   * permission to perform the operation. SERVICE_QUOTA_EXCEEDED - The request exceeded a service
   * quota. DOMAIN_NOT_FOUND - The case domain was del
   */
  failedItems: BatchCreateRelatedItemErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateRelatedItemResponseSchema: Schema<BatchCreateRelatedItemResponse> =
  s.object<BatchCreateRelatedItemResponse>(
    {
      successfulItems: s.array(s.lazy(() => batchCreateRelatedItemSuccessEntrySchema)),
      failedItems: s.array(s.lazy(() => batchCreateRelatedItemErrorEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
