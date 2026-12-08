import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchContactsTimeRangeSchema, type SearchContactsTimeRange } from "./search-contacts-time-range.js";
import {
  searchContactsTimestampConditionSchema,
  type SearchContactsTimestampCondition,
} from "./search-contacts-timestamp-condition.js";

export type SearchContactsAdditionalTimeRangeCriteria = {
  timeRange?: SearchContactsTimeRange;
  timestampCondition?: SearchContactsTimestampCondition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsAdditionalTimeRangeCriteriaSchema: Schema<SearchContactsAdditionalTimeRangeCriteria> =
  s.object<SearchContactsAdditionalTimeRangeCriteria>(
    {
      timeRange: s.optional(s.lazy(() => searchContactsTimeRangeSchema)),
      timestampCondition: s.optional(s.lazy(() => searchContactsTimestampConditionSchema)),
      _keysMap: {
        timeRange: "TimeRange",
        timestampCondition: "TimestampCondition",
      },
    },
    { additionalProperties: s.json() },
  );
