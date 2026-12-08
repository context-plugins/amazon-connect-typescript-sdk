import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testCaseSummarySchema, type TestCaseSummary } from "./test-case-summary.js";

export type ListTestCasesResponse = {
  /** Information about the tests. */
  testCaseSummaryList?: TestCaseSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestCasesResponseSchema: Schema<ListTestCasesResponse> = s.object<ListTestCasesResponse>(
  {
    testCaseSummaryList: s.optional(s.array(s.lazy(() => testCaseSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      testCaseSummaryList: "TestCaseSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
