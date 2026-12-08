import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the contact analysis reference type. */
export const StatusContactAnalysisReference = {
  Available: "AVAILABLE",
  Deleted: "DELETED",
  Approved: "APPROVED",
  Rejected: "REJECTED",
  Processing: "PROCESSING",
  Failed: "FAILED",
  Drafting: "DRAFTING",
} as const;
export type StatusContactAnalysisReference =
  | (typeof StatusContactAnalysisReference)[keyof typeof StatusContactAnalysisReference]
  | (string & {});

export const statusContactAnalysisReferenceSchema: EnumSchema<StatusContactAnalysisReference> =
  s.enumOf<StatusContactAnalysisReference>(StatusContactAnalysisReference);
