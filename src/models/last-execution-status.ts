import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";

export type LastExecutionStatus = {
  /** The job status enum string. */
  executionStatus?: ExecutionStatus;
  /** The status message of a job. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lastExecutionStatusSchema: Schema<LastExecutionStatus> = s.object<LastExecutionStatus>(
  {
    executionStatus: s.optional(s.lazy(() => executionStatusSchema)),
    statusMessage: s.optional(s.string()),
    _keysMap: {
      executionStatus: "ExecutionStatus",
      statusMessage: "StatusMessage",
    },
  },
  { additionalProperties: s.json() },
);
