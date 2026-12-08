import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusDescribeTestCase = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusDescribeTestCase =
  | (typeof StatusDescribeTestCase)[keyof typeof StatusDescribeTestCase]
  | (string & {});

export const statusDescribeTestCaseSchema: EnumSchema<StatusDescribeTestCase> =
  s.enumOf<StatusDescribeTestCase>(StatusDescribeTestCase);
