import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeSearchContactsTimeRangeSchema,
  type TypeSearchContactsTimeRange,
} from "./type-search-contacts-time-range.js";

export type SearchContactsTimeRange = {
  /** The type of timestamp to search. */
  type: TypeSearchContactsTimeRange;
  /** The start time of the time range. */
  startTime: Date;
  /** The end time of the time range. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsTimeRangeSchema: Schema<SearchContactsTimeRange> =
  s.object<SearchContactsTimeRange>(
    {
      type: typeSearchContactsTimeRangeSchema,
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      _keysMap: {
        type: "Type",
        startTime: "StartTime",
        endTime: "EndTime",
      },
    },
    { additionalProperties: s.json() },
  );
