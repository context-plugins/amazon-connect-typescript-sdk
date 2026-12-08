import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTestCaseResponse = {
  /** The identifier of the test. */
  testCaseId?: string;
  /** The Amazon Resource Name (ARN) of the test. */
  testCaseArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTestCaseResponseSchema: Schema<CreateTestCaseResponse> = s.object<CreateTestCaseResponse>(
  {
    testCaseId: s.optional(s.string()),
    testCaseArn: s.optional(s.string()),
    _keysMap: {
      testCaseId: "TestCaseId",
      testCaseArn: "TestCaseArn",
    },
  },
  { additionalProperties: s.json() },
);
