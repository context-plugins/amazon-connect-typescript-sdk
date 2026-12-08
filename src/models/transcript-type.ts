import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Transcript type. */
export const TranscriptType = {
  Raw: "RAW",
  Redacted: "REDACTED",
} as const;
export type TranscriptType = (typeof TranscriptType)[keyof typeof TranscriptType] | (string & {});

export const transcriptTypeSchema: EnumSchema<TranscriptType> = s.enumOf<TranscriptType>(TranscriptType);
