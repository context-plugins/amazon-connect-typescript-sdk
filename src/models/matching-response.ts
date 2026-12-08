import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoMergingSchema, type AutoMerging } from "./auto-merging.js";
import { exportingConfigSchema, type ExportingConfig } from "./exporting-config.js";
import { jobScheduleSchema, type JobSchedule } from "./job-schedule.js";

export type MatchingResponse = {
  /** The flag that enables the matching process of duplicate profiles. */
  enabled?: boolean;
  jobSchedule?: JobSchedule;
  autoMerging?: AutoMerging;
  exportingConfig?: ExportingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchingResponseSchema: Schema<MatchingResponse> = s.object<MatchingResponse>(
  {
    enabled: s.optional(s.boolean()),
    jobSchedule: s.optional(s.lazy(() => jobScheduleSchema)),
    autoMerging: s.optional(s.lazy(() => autoMergingSchema)),
    exportingConfig: s.optional(s.lazy(() => exportingConfigSchema)),
    _keysMap: {
      enabled: "Enabled",
      jobSchedule: "JobSchedule",
      autoMerging: "AutoMerging",
      exportingConfig: "ExportingConfig",
    },
  },
  { additionalProperties: s.json() },
);
