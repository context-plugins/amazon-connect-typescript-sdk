import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the attached file. */
export const FileStatus = {
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Processing: "PROCESSING",
  Failed: "FAILED",
  Drafting: "DRAFTING",
} as const;
export type FileStatus = (typeof FileStatus)[keyof typeof FileStatus] | (string & {});

export const fileStatusSchema: EnumSchema<FileStatus> = s.enumOf<FileStatus>(FileStatus);
