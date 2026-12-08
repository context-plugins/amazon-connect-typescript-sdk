import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleAttributeFilterSchema, type RuleAttributeFilter } from "./rule-attribute-filter.js";

export type RulesSearchFilter = {
  attributeFilter?: RuleAttributeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesSearchFilterSchema: Schema<RulesSearchFilter> = s.object<RulesSearchFilter>(
  {
    attributeFilter: s.optional(s.lazy(() => ruleAttributeFilterSchema)),
    _keysMap: {
      attributeFilter: "AttributeFilter",
    },
  },
  { additionalProperties: s.json() },
);
