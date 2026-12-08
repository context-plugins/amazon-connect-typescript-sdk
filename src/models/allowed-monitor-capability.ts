import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedMonitorCapability = {
  SilentMonitor: "SILENT_MONITOR",
  Barge: "BARGE",
} as const;
export type AllowedMonitorCapability =
  | (typeof AllowedMonitorCapability)[keyof typeof AllowedMonitorCapability]
  | (string & {});

export const allowedMonitorCapabilitySchema: EnumSchema<AllowedMonitorCapability> =
  s.enumOf<AllowedMonitorCapability>(AllowedMonitorCapability);
