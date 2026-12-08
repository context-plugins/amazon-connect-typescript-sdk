import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleSchema, type Schedule } from "./schedule.js";

export type V2CampaignsScheduleRequest = {
  schedule: Schedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsScheduleRequestSchema: Schema<V2CampaignsScheduleRequest> =
  s.object<V2CampaignsScheduleRequest>(
    {
      schedule: scheduleSchema,
    },
    { additionalProperties: s.json() },
  );
