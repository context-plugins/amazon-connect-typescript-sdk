import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the test status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
 * validation on the content. The SAVED status does not initiate validation of the content.
 */
export const StatusTestCasesRequest = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusTestCasesRequest =
  | (typeof StatusTestCasesRequest)[keyof typeof StatusTestCasesRequest]
  | (string & {});

export const statusTestCasesRequestSchema: EnumSchema<StatusTestCasesRequest> =
  s.enumOf<StatusTestCasesRequest>(StatusTestCasesRequest);
