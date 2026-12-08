import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the test status as either SAVED or PUBLISHED. */
export const StatusTestCase = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusTestCase = (typeof StatusTestCase)[keyof typeof StatusTestCase] | (string & {});

export const statusTestCaseSchema: EnumSchema<StatusTestCase> = s.enumOf<StatusTestCase>(StatusTestCase);
