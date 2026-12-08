import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseExecutionStatusSchema, type TestCaseExecutionStatus } from "./test-case-execution-status.js";

export type TestCaseExecution = {
  /** The timestamp when the test case execution started. */
  startTime?: Date;
  /** The timestamp when the test case execution ended. */
  endTime?: Date;
  /** The identifier of the test case execution. */
  testCaseExecutionId?: string;
  /** The identifier of the test case. */
  testCaseId?: string;
  /** The status of the test case execution. */
  testCaseExecutionStatus?: TestCaseExecutionStatus;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseExecutionSchema: Schema<TestCaseExecution> = s.object<TestCaseExecution>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    testCaseExecutionId: s.optional(s.string()),
    testCaseId: s.optional(s.string()),
    testCaseExecutionStatus: s.optional(s.lazy(() => testCaseExecutionStatusSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      startTime: "StartTime",
      endTime: "EndTime",
      testCaseExecutionId: "TestCaseExecutionId",
      testCaseId: "TestCaseId",
      testCaseExecutionStatus: "TestCaseExecutionStatus",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
