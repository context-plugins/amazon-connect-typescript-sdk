import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseSchema, type TestCase } from "./test-case.js";

export type SearchTestCasesResponse = {
  /** Information about the test cases. */
  testCases?: TestCase[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of test cases which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchTestCasesResponseSchema: Schema<SearchTestCasesResponse> =
  s.object<SearchTestCasesResponse>(
    {
      testCases: s.optional(s.array(s.lazy(() => testCaseSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        testCases: "TestCases",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
