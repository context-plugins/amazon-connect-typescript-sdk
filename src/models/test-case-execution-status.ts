import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the test case execution. */
export const TestCaseExecutionStatus = {
  Initiated: "INITIATED",
  Passed: "PASSED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Stopped: "STOPPED",
} as const;
export type TestCaseExecutionStatus =
  | (typeof TestCaseExecutionStatus)[keyof typeof TestCaseExecutionStatus]
  | (string & {});

export const testCaseExecutionStatusSchema: EnumSchema<TestCaseExecutionStatus> =
  s.enumOf<TestCaseExecutionStatus>(TestCaseExecutionStatus);
