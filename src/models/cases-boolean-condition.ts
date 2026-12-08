import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { booleanOperandsSchema, type BooleanOperands } from "./boolean-operands.js";
import { compoundConditionSchema, type CompoundCondition } from "./compound-condition.js";

/** Exactly one member is set. */
export type CasesBooleanCondition = {
  equalTo?: BooleanOperands;
  notEqualTo?: BooleanOperands;
  andAll?: CompoundCondition;
  orAll?: CompoundCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesBooleanConditionSchema: Schema<CasesBooleanCondition> = s.object<CasesBooleanCondition>(
  {
    equalTo: s.optional(s.lazy(() => booleanOperandsSchema)),
    notEqualTo: s.optional(s.lazy(() => booleanOperandsSchema)),
    andAll: s.optional(s.lazy(() => compoundConditionSchema)),
    orAll: s.optional(s.lazy(() => compoundConditionSchema)),
  },
  { additionalProperties: s.json() },
);
