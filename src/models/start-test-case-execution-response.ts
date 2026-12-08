import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusInitiatedSchema, type StatusInitiated } from "./status-initiated.js";

export type StartTestCaseExecutionResponse = {
  /** The identifier of the test case execution. */
  testCaseExecutionId?: string;
  /** The identifier of the test case resource that was executed. */
  testCaseId?: string;
  status?: StatusInitiated;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startTestCaseExecutionResponseSchema: Schema<StartTestCaseExecutionResponse> =
  s.object<StartTestCaseExecutionResponse>(
    {
      testCaseExecutionId: s.optional(s.string()),
      testCaseId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusInitiatedSchema)),
      _keysMap: {
        testCaseExecutionId: "TestCaseExecutionId",
        testCaseId: "TestCaseId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
