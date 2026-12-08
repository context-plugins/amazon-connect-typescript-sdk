import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes whether the profile was absent or present in the segment. */
export const QueryResult = {
  Present: "PRESENT",
  Absent: "ABSENT",
} as const;
export type QueryResult = (typeof QueryResult)[keyof typeof QueryResult] | (string & {});

export const queryResultSchema: EnumSchema<QueryResult> = s.enumOf<QueryResult>(QueryResult);
