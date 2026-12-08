import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedBatchAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the resource that failed to be associated. */
  resourceArn?: string;
  /** The error code indicating why the association failed. */
  errorCode?: string;
  /** An error message describing why the association failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedBatchAssociationSummarySchema: Schema<FailedBatchAssociationSummary> =
  s.object<FailedBatchAssociationSummary>(
    {
      resourceArn: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        resourceArn: "ResourceArn",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
