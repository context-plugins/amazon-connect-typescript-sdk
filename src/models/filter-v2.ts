import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterV2StringConditionSchema, type FilterV2StringCondition } from "./filter-v2-string-condition.js";

export type FilterV2 = {
  /**
   * The key to use for filtering data. For example, QUEUE, ROUTING_PROFILE, AGENT, CHANNEL,
   * AGENT_HIERARCHY_LEVEL_ONE, AGENT_HIERARCHY_LEVEL_TWO, AGENT_HIERARCHY_LEVEL_THREE,
   * AGENT_HIERARCHY_LEVEL_FOUR, AGENT_HIERARCHY_LEVEL_FIVE. There must be at least 1 key and a
   * maximum 5 keys.
   */
  filterKey?: string;
  /**
   * The identifiers to use for filtering data. For example, if you have a filter key of QUEUE, you
   * would add queue IDs or ARNs in FilterValues.
   */
  filterValues?: string[];
  stringCondition?: FilterV2StringCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterV2Schema: Schema<FilterV2> = s.object<FilterV2>(
  {
    filterKey: s.optional(s.string()),
    filterValues: s.optional(s.array(s.string())),
    stringCondition: s.optional(s.lazy(() => filterV2StringConditionSchema)),
    _keysMap: {
      filterKey: "FilterKey",
      filterValues: "FilterValues",
      stringCondition: "StringCondition",
    },
  },
  { additionalProperties: s.json() },
);
