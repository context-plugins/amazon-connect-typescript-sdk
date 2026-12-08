import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the recording/transcript. */
export const StatusRecordingInfo = {
  Available: "AVAILABLE",
  Deleted: "DELETED",
} as const;
export type StatusRecordingInfo =
  | (typeof StatusRecordingInfo)[keyof typeof StatusRecordingInfo]
  | (string & {});

export const statusRecordingInfoSchema: EnumSchema<StatusRecordingInfo> =
  s.enumOf<StatusRecordingInfo>(StatusRecordingInfo);
