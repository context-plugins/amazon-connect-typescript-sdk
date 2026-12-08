import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the test case execution. */
export const StatusGetTestCaseExecutionSummaryResponse = {
  Initiated: "INITIATED",
  Passed: "PASSED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Stopped: "STOPPED",
} as const;
export type StatusGetTestCaseExecutionSummaryResponse =
  | (typeof StatusGetTestCaseExecutionSummaryResponse)[keyof typeof StatusGetTestCaseExecutionSummaryResponse]
  | (string & {});

export const statusGetTestCaseExecutionSummaryResponseSchema: EnumSchema<StatusGetTestCaseExecutionSummaryResponse> =
  s.enumOf<StatusGetTestCaseExecutionSummaryResponse>(StatusGetTestCaseExecutionSummaryResponse);
