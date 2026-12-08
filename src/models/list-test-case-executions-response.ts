import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseExecutionSchema, type TestCaseExecution } from "./test-case-execution.js";

export type ListTestCaseExecutionsResponse = {
  /** An array of test case execution summary objects. */
  testCaseExecutions?: TestCaseExecution[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestCaseExecutionsResponseSchema: Schema<ListTestCaseExecutionsResponse> =
  s.object<ListTestCaseExecutionsResponse>(
    {
      testCaseExecutions: s.optional(s.array(s.lazy(() => testCaseExecutionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        testCaseExecutions: "TestCaseExecutions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
