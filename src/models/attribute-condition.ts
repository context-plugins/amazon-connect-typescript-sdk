import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchCriteriaSchema, type MatchCriteria } from "./match-criteria.js";
import { rangeSchema, type Range } from "./range.js";

export type AttributeCondition = {
  /** The name of predefined attribute. */
  name?: string;
  /** The value of predefined attribute. */
  value?: string;
  /** The proficiency level of the condition. */
  proficiencyLevel?: number;
  range?: Range;
  matchCriteria?: MatchCriteria;
  /** The operator of the condition. */
  comparisonOperator?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeConditionSchema: Schema<AttributeCondition> = s.object<AttributeCondition>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    proficiencyLevel: s.optional(s.float64()),
    range: s.optional(s.lazy(() => rangeSchema)),
    matchCriteria: s.optional(s.lazy(() => matchCriteriaSchema)),
    comparisonOperator: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      value: "Value",
      proficiencyLevel: "ProficiencyLevel",
      range: "Range",
      matchCriteria: "MatchCriteria",
      comparisonOperator: "ComparisonOperator",
    },
  },
  { additionalProperties: s.json() },
);
