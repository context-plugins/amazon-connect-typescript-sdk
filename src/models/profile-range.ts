import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unitSchema, type Unit } from "./unit.js";
import { valueRangeSchema, type ValueRange } from "./value-range.js";

export type ProfileRange = {
  /** The amount of time of the specified unit. */
  value?: number;
  /** The unit of time. */
  unit?: Unit;
  valueRange?: ValueRange;
  /**
   * An expression specifying the field in your JSON object from which the date should be parsed.
   * The expression should follow the structure of \"{ObjectTypeName.}\". E.g. if your object type
   * is MyType and source JSON is {"generatedAt": {"timestamp": "1737587945945"}}, then
   * TimestampSource should be "{MyType.generatedAt.timestamp}".
   */
  timestampSource?: string;
  /**
   * The format the timestamp field in your JSON object is specified. This value should be one of
   * EPOCHMILLI (for Unix epoch timestamps with second/millisecond level precision) or ISO_8601
   * (following ISO_8601 format with second/millisecond level precision, with an optional offset of
   * Z or in the format HH:MM or HHMM.). E.g. if your object type is MyType and source JSON is
   * {"generatedAt": {"timestamp": "2001-07-04T12:08:56.235-0700"}}, then TimestampFormat should be
   * "ISO_8601".
   */
  timestampFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profileRangeSchema: Schema<ProfileRange> = s.object<ProfileRange>(
  {
    value: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitSchema)),
    valueRange: s.optional(s.lazy(() => valueRangeSchema)),
    timestampSource: s.optional(s.string()),
    timestampFormat: s.optional(s.string()),
    _keysMap: {
      value: "Value",
      unit: "Unit",
      valueRange: "ValueRange",
      timestampSource: "TimestampSource",
      timestampFormat: "TimestampFormat",
    },
  },
  { additionalProperties: s.json() },
);
