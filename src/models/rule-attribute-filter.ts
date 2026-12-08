import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleAttributeAndConditionSchema,
  type RuleAttributeAndCondition,
} from "./rule-attribute-and-condition.js";
import { tagConditionSchema, type TagCondition } from "./tag-condition.js";

export type RuleAttributeFilter = {
  /** A list of conditions which would be applied together with an OR condition. */
  orConditions?: RuleAttributeAndCondition[];
  andCondition?: RuleAttributeAndCondition;
  tagCondition?: TagCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleAttributeFilterSchema: Schema<RuleAttributeFilter> = s.object<RuleAttributeFilter>(
  {
    orConditions: s.optional(s.array(s.lazy(() => ruleAttributeAndConditionSchema))),
    andCondition: s.optional(s.lazy(() => ruleAttributeAndConditionSchema)),
    tagCondition: s.optional(s.lazy(() => tagConditionSchema)),
    _keysMap: {
      orConditions: "OrConditions",
      andCondition: "AndCondition",
      tagCondition: "TagCondition",
    },
  },
  { additionalProperties: s.json() },
);
