import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValueRange = {
  /**
   * The start time of when to include objects. Use positive numbers to indicate that the starting
   * point is in the past, and negative numbers to indicate it is in the future.
   */
  start: number;
  /**
   * The end time of when to include objects. Use positive numbers to indicate that the starting
   * point is in the past, and negative numbers to indicate it is in the future.
   */
  end: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const valueRangeSchema: Schema<ValueRange> = s.object<ValueRange>(
  {
    start: s.int(),
    end: s.int(),
    _keysMap: {
      start: "Start",
      end: "End",
    },
  },
  { additionalProperties: s.json() },
);
