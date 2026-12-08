import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the test case. */
export const StatusConditionTestCaseSearchCriteria = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusConditionTestCaseSearchCriteria =
  | (typeof StatusConditionTestCaseSearchCriteria)[keyof typeof StatusConditionTestCaseSearchCriteria]
  | (string & {});

export const statusConditionTestCaseSearchCriteriaSchema: EnumSchema<StatusConditionTestCaseSearchCriteria> =
  s.enumOf<StatusConditionTestCaseSearchCriteria>(StatusConditionTestCaseSearchCriteria);
