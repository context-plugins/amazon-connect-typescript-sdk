import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the asynchronous job for exporting the segment snapshot. */
export const StatusGetSegmentSnapshotResponse = {
  Completed: "COMPLETED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type StatusGetSegmentSnapshotResponse =
  | (typeof StatusGetSegmentSnapshotResponse)[keyof typeof StatusGetSegmentSnapshotResponse]
  | (string & {});

export const statusGetSegmentSnapshotResponseSchema: EnumSchema<StatusGetSegmentSnapshotResponse> =
  s.enumOf<StatusGetSegmentSnapshotResponse>(StatusGetSegmentSnapshotResponse);
