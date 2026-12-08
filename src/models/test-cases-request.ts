import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTestCasesRequestSchema, type StatusTestCasesRequest } from "./status-test-cases-request.js";
import { testCaseEntryPointSchema, type TestCaseEntryPoint } from "./test-case-entry-point.js";

export type TestCasesRequest = {
  /** The name of the test. */
  name: string;
  /** The description of the test. */
  description?: string;
  /** The JSON string that represents the content of the test. */
  content: string;
  entryPoint?: TestCaseEntryPoint;
  /** Defines the initial custom attributes for your test. */
  initializationData?: string;
  /**
   * Indicates the test status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content. The SAVED status does not initiate validation of the content.
   */
  status?: StatusTestCasesRequest;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCasesRequestSchema: Schema<TestCasesRequest> = s.object<TestCasesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    content: s.string(),
    entryPoint: s.optional(s.lazy(() => testCaseEntryPointSchema)),
    initializationData: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusTestCasesRequestSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      content: "Content",
      entryPoint: "EntryPoint",
      initializationData: "InitializationData",
      status: "Status",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
