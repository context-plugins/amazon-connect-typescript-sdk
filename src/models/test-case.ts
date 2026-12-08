import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestCaseSchema, type StatusTestCase } from "./status-test-case.js";
import { testCaseEntryPointSchema, type TestCaseEntryPoint } from "./test-case-entry-point.js";

export type TestCase = {
  /** The Amazon Resource Name (ARN) of the test case. */
  arn?: string;
  /** The identifier of the test case. */
  id?: string;
  /** The name of the test case. */
  name?: string;
  /** The JSON string that represents the content of the test. */
  content?: string;
  entryPoint?: TestCaseEntryPoint;
  /**
   * Defines the test attributes for precise data representation. The value must be a valid JSON
   * string.
   */
  initializationData?: string;
  /** The description of the test case. */
  description?: string;
  /** Indicates the test status as either SAVED or PUBLISHED. */
  status?: StatusTestCase;
  /** The time at which the test case was last modified. */
  lastModifiedTime?: Date;
  /** The region in which the test case was last modified. */
  lastModifiedRegion?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** The SHA256 hash of the test case content. */
  testCaseSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseSchema: Schema<TestCase> = s.object<TestCase>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    content: s.optional(s.string()),
    entryPoint: s.optional(s.lazy(() => testCaseEntryPointSchema)),
    initializationData: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusTestCaseSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    testCaseSha256: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      content: "Content",
      entryPoint: "EntryPoint",
      initializationData: "InitializationData",
      description: "Description",
      status: "Status",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      tags: "Tags",
      testCaseSha256: "TestCaseSha256",
    },
  },
  { additionalProperties: s.json() },
);
