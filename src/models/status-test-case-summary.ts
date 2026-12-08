import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the test case. */
export const StatusTestCaseSummary = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusTestCaseSummary =
  | (typeof StatusTestCaseSummary)[keyof typeof StatusTestCaseSummary]
  | (string & {});

export const statusTestCaseSummarySchema: EnumSchema<StatusTestCaseSummary> =
  s.enumOf<StatusTestCaseSummary>(StatusTestCaseSummary);
