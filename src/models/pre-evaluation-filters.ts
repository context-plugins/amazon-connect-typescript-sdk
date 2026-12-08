import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { preEvaluationFilterSchema, type PreEvaluationFilter } from "./pre-evaluation-filter.js";

export type PreEvaluationFilters = {
  /**
   * A list of conditions that the rule evaluates together using AND logic. All conditions must be
   * met for the event to be evaluated by the rule.
   */
  andConditions?: PreEvaluationFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preEvaluationFiltersSchema: Schema<PreEvaluationFilters> = s.object<PreEvaluationFilters>(
  {
    andConditions: s.optional(s.array(s.lazy(() => preEvaluationFilterSchema))),
    _keysMap: {
      andConditions: "AndConditions",
    },
  },
  { additionalProperties: s.json() },
);
