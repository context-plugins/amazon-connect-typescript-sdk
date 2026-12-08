import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestCaseSummarySchema, type StatusTestCaseSummary } from "./status-test-case-summary.js";

export type TestCaseSummary = {
  /** The identifier of the test case. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the test case. */
  arn?: string;
  /** The name of the test case. */
  name?: string;
  /** The status of the test case. */
  status?: StatusTestCaseSummary;
  /** The time at which the test case was last modified. */
  lastModifiedTime?: Date;
  /** The region in which the test case was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseSummarySchema: Schema<TestCaseSummary> = s.object<TestCaseSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusTestCaseSummarySchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      status: "Status",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
