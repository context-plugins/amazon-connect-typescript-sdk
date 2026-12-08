import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusConditionTestCaseSearchCriteriaSchema,
  type StatusConditionTestCaseSearchCriteria,
} from "./status-condition-test-case-search-criteria.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type TestCaseSearchCriteria = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: TestCaseSearchCriteria[];
  /** A list of conditions which would be applied together with an AND condition. */
  andConditions?: TestCaseSearchCriteria[];
  stringCondition?: StringCondition;
  /** The status of the test case. */
  statusCondition?: StatusConditionTestCaseSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testCaseSearchCriteriaSchema: Schema<TestCaseSearchCriteria> = s.object<TestCaseSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => testCaseSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => testCaseSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    statusCondition: s.optional(s.lazy(() => statusConditionTestCaseSearchCriteriaSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
      statusCondition: "StatusCondition",
    },
  },
  { additionalProperties: s.json() },
);
