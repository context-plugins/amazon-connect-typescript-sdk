import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scoring mode of the evaluation form. */
export const Mode = {
  QuestionOnly: "QUESTION_ONLY",
  SectionOnly: "SECTION_ONLY",
  PointsBased: "POINTS_BASED",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
