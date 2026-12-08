import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSegmentSnapshotResponse = {
  /** The unique identifier of the segment snapshot. */
  snapshotId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSegmentSnapshotResponseSchema: Schema<CreateSegmentSnapshotResponse> =
  s.object<CreateSegmentSnapshotResponse>(
    {
      snapshotId: s.string(),
      _keysMap: {
        snapshotId: "SnapshotId",
      },
    },
    { additionalProperties: s.json() },
  );
