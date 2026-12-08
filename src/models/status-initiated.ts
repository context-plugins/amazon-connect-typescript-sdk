import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusInitiated = {
  Initiated: "INITIATED",
  Passed: "PASSED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Stopped: "STOPPED",
} as const;
export type StatusInitiated = (typeof StatusInitiated)[keyof typeof StatusInitiated] | (string & {});

export const statusInitiatedSchema: EnumSchema<StatusInitiated> = s.enumOf<StatusInitiated>(StatusInitiated);
