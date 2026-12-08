import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseSchema, type TestCase } from "./test-case.js";

export type DescribeTestCaseResponse = {
  testCase?: TestCase;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTestCaseResponseSchema: Schema<DescribeTestCaseResponse> =
  s.object<DescribeTestCaseResponse>(
    {
      testCase: s.optional(s.lazy(() => testCaseSchema)),
      _keysMap: {
        testCase: "TestCase",
      },
    },
    { additionalProperties: s.json() },
  );
