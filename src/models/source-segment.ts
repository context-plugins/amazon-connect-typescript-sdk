import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceSegment = {
  /** The unique name of the segment definition. */
  segmentDefinitionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSegmentSchema: Schema<SourceSegment> = s.object<SourceSegment>(
  {
    segmentDefinitionName: s.optional(s.string()),
    _keysMap: {
      segmentDefinitionName: "SegmentDefinitionName",
    },
  },
  { additionalProperties: s.json() },
);
