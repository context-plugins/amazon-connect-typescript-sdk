import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedBatchAssociationSummarySchema,
  type FailedBatchAssociationSummary,
} from "./failed-batch-association-summary.js";
import {
  successfulBatchAssociationSummarySchema,
  type SuccessfulBatchAssociationSummary,
} from "./successful-batch-association-summary.js";

export type AssociateWorkspaceResponse = {
  /** A list of resources that were successfully associated with the workspace. */
  successfulList?: SuccessfulBatchAssociationSummary[];
  /**
   * A list of resources that failed to be associated with the workspace, including error details.
   */
  failedList?: FailedBatchAssociationSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateWorkspaceResponseSchema: Schema<AssociateWorkspaceResponse> =
  s.object<AssociateWorkspaceResponse>(
    {
      successfulList: s.optional(s.array(s.lazy(() => successfulBatchAssociationSummarySchema))),
      failedList: s.optional(s.array(s.lazy(() => failedBatchAssociationSummarySchema))),
      _keysMap: {
        successfulList: "SuccessfulList",
        failedList: "FailedList",
      },
    },
    { additionalProperties: s.json() },
  );
