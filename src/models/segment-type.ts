import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SegmentType = {
  Transcript: "Transcript",
  Categories: "Categories",
  Issues: "Issues",
  Event: "Event",
  Attachments: "Attachments",
  PostContactSummary: "PostContactSummary",
  ExtractedInformation: "ExtractedInformation",
} as const;
export type SegmentType = (typeof SegmentType)[keyof typeof SegmentType] | (string & {});

export const segmentTypeSchema: EnumSchema<SegmentType> = s.enumOf<SegmentType>(SegmentType);
