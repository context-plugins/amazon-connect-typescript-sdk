import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesBooleanConditionSchema, type CasesBooleanCondition } from "./cases-boolean-condition.js";

export type CompoundCondition = {
  /**
   * The list of conditions to combine using the logical operator. For API users: A case rule can
   * have a maximum of 5 conditions, spread across a maximum of 2 levels of nesting.
   */
  conditions: CasesBooleanCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compoundConditionSchema: Schema<CompoundCondition> = s.object<CompoundCondition>(
  {
    conditions: s.array(s.lazy(() => casesBooleanConditionSchema)),
  },
  { additionalProperties: s.json() },
);
