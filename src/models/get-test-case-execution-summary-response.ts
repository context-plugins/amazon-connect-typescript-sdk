import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { observationSummarySchema, type ObservationSummary } from "./observation-summary.js";
import {
  statusGetTestCaseExecutionSummaryResponseSchema,
  type StatusGetTestCaseExecutionSummaryResponse,
} from "./status-get-test-case-execution-summary-response.js";

export type GetTestCaseExecutionSummaryResponse = {
  /** The timestamp when the test case execution started. */
  startTime?: Date;
  /** The timestamp when the test case execution ended. */
  endTime?: Date;
  /** The status of the test case execution. */
  status?: StatusGetTestCaseExecutionSummaryResponse;
  observationSummary?: ObservationSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTestCaseExecutionSummaryResponseSchema: Schema<GetTestCaseExecutionSummaryResponse> =
  s.object<GetTestCaseExecutionSummaryResponse>(
    {
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      status: s.optional(s.lazy(() => statusGetTestCaseExecutionSummaryResponseSchema)),
      observationSummary: s.optional(s.lazy(() => observationSummarySchema)),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        status: "Status",
        observationSummary: "ObservationSummary",
      },
    },
    { additionalProperties: s.json() },
  );
