import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionRecordSchema, type ExecutionRecord } from "./execution-record.js";

export type ListTestCaseExecutionRecordsResponse = {
  /** An array of test case execution record objects. */
  executionRecords?: ExecutionRecord[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestCaseExecutionRecordsResponseSchema: Schema<ListTestCaseExecutionRecordsResponse> =
  s.object<ListTestCaseExecutionRecordsResponse>(
    {
      executionRecords: s.optional(s.array(s.lazy(() => executionRecordSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        executionRecords: "ExecutionRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
