import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataPullModeSchema, type DataPullMode } from "./data-pull-mode.js";

export type ScheduledTriggerProperties = {
  /**
   * The scheduling expression that determines the rate at which the schedule will run, for example
   * rate (5 minutes).
   */
  scheduleExpression: string;
  /**
   * Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer
   * for each flow run.
   */
  dataPullMode?: DataPullMode;
  /** Specifies the scheduled start time for a scheduled-trigger flow. */
  scheduleStartTime?: Date;
  /** Specifies the scheduled end time for a scheduled-trigger flow. */
  scheduleEndTime?: Date;
  /**
   * Specifies the time zone used when referring to the date and time of a scheduled-triggered flow,
   * such as America/New_York.
   */
  timezone?: string;
  /**
   * Specifies the optional offset that is added to the time interval for a schedule-triggered flow.
   */
  scheduleOffset?: number;
  /**
   * Specifies the date range for the records to import from the connector in the first flow run.
   */
  firstExecutionFrom?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledTriggerPropertiesSchema: Schema<ScheduledTriggerProperties> =
  s.object<ScheduledTriggerProperties>(
    {
      scheduleExpression: s.string(),
      dataPullMode: s.optional(s.lazy(() => dataPullModeSchema)),
      scheduleStartTime: s.optional(s.dateTime()),
      scheduleEndTime: s.optional(s.dateTime()),
      timezone: s.optional(s.string()),
      scheduleOffset: s.optional(s.int()),
      firstExecutionFrom: s.optional(s.dateTime()),
      _keysMap: {
        scheduleExpression: "ScheduleExpression",
        dataPullMode: "DataPullMode",
        scheduleStartTime: "ScheduleStartTime",
        scheduleEndTime: "ScheduleEndTime",
        timezone: "Timezone",
        scheduleOffset: "ScheduleOffset",
        firstExecutionFrom: "FirstExecutionFrom",
      },
    },
    { additionalProperties: s.json() },
  );
