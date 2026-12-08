import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestCasesRequestSchema, type StatusTestCasesRequest } from "./status-test-cases-request.js";
import { testCaseEntryPointSchema, type TestCaseEntryPoint } from "./test-case-entry-point.js";

export type TestCasesRequestUpdateTestCase = {
  /** The JSON string that represents the content of the test. */
  content?: string;
  entryPoint?: TestCaseEntryPoint;
  /** Defines the test attributes for precise data representation. */
  initializationData?: string;
  /** The name of the test case. */
  name?: string;
  /** The description of the test case. */
  description?: string;
  /**
   * Indicates the test status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content. The SAVED status does not initiate validation of the content.
   */
  status?: StatusTestCasesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCasesRequestUpdateTestCaseSchema: Schema<TestCasesRequestUpdateTestCase> =
  s.object<TestCasesRequestUpdateTestCase>(
    {
      content: s.optional(s.string()),
      entryPoint: s.optional(s.lazy(() => testCaseEntryPointSchema)),
      initializationData: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusTestCasesRequestSchema)),
      _keysMap: {
        content: "Content",
        entryPoint: "EntryPoint",
        initializationData: "InitializationData",
        name: "Name",
        description: "Description",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
