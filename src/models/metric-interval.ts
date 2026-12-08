import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalSchema, type Interval } from "./interval.js";

export type MetricInterval = {
  /** The interval period provided in the API request. */
  interval?: Interval;
  /**
   * The timestamp, in UNIX Epoch time format. Start time is based on the interval period selected.
   */
  startTime?: Date;
  /**
   * The timestamp, in UNIX Epoch time format. End time is based on the interval period selected.
   * For example, If IntervalPeriod is selected THIRTY_MIN, StartTime and EndTime in the API request
   * differs by 1 day, then 48 results are returned in the response. Each result is aggregated by
   * the 30 minutes period, with each StartTime and EndTime differing by 30 minutes.
   */
  endTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricIntervalSchema: Schema<MetricInterval> = s.object<MetricInterval>(
  {
    interval: s.optional(s.lazy(() => intervalSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    _keysMap: {
      interval: "Interval",
      startTime: "StartTime",
      endTime: "EndTime",
    },
  },
  { additionalProperties: s.json() },
);
