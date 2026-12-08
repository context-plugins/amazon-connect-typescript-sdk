import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayOfTheWeekSchema, type DayOfTheWeek } from "./day-of-the-week.js";

export type JobSchedule = {
  /** The day when the Identity Resolution Job should run every week. */
  dayOfTheWeek: DayOfTheWeek;
  /** The time when the Identity Resolution Job should run every week. */
  time: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobScheduleSchema: Schema<JobSchedule> = s.object<JobSchedule>(
  {
    dayOfTheWeek: dayOfTheWeekSchema,
    time: s.string(),
    _keysMap: {
      dayOfTheWeek: "DayOfTheWeek",
      time: "Time",
    },
  },
  { additionalProperties: s.json() },
);
