import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringConditionSchema, type StringCondition } from "./string-condition.js";

export type DataTableSearchCriteria = {
  /** The criteria's or conditions. */
  orConditions?: DataTableSearchCriteria[];
  /** The criteria's and conditions. */
  andConditions?: DataTableSearchCriteria[];
  stringCondition?: StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTableSearchCriteriaSchema: Schema<DataTableSearchCriteria> =
  s.object<DataTableSearchCriteria>(
    {
      orConditions: s.optional(s.array(s.lazy(() => dataTableSearchCriteriaSchema))),
      andConditions: s.optional(s.array(s.lazy(() => dataTableSearchCriteriaSchema))),
      stringCondition: s.optional(s.lazy(() => stringConditionSchema)),
      _keysMap: {
        orConditions: "OrConditions",
        andConditions: "AndConditions",
        stringCondition: "StringCondition",
      },
    },
    { additionalProperties: s.json() },
  );
