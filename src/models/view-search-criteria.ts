import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";
import { viewStatusConditionSchema, type ViewStatusCondition } from "./view-status-condition.js";
import { viewTypeConditionSchema, type ViewTypeCondition } from "./view-type-condition.js";

export type ViewSearchCriteria = {
  /** A list of conditions to be met, where at least one condition must be satisfied. */
  orConditions?: ViewSearchCriteria[];
  /** A list of conditions that must all be satisfied. */
  andConditions?: ViewSearchCriteria[];
  stringCondition?: StringCondition;
  /** A condition that filters views by their type. */
  viewTypeCondition?: ViewTypeCondition;
  /** A condition that filters views by their status. */
  viewStatusCondition?: ViewStatusCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewSearchCriteriaSchema: Schema<ViewSearchCriteria> = s.object<ViewSearchCriteria>(
  {
    orConditions: s.optional(s.array(s.lazy(() => viewSearchCriteriaSchema))),
    andConditions: s.optional(s.array(s.lazy(() => viewSearchCriteriaSchema))),
    stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
    viewTypeCondition: s.optional(s.lazy(() => viewTypeConditionSchema)),
    viewStatusCondition: s.optional(s.lazy(() => viewStatusConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andConditions: "AndConditions",
      stringCondition: "StringCondition",
      viewTypeCondition: "ViewTypeCondition",
      viewStatusCondition: "ViewStatusCondition",
    },
  },
  { additionalProperties: s.json() },
);
