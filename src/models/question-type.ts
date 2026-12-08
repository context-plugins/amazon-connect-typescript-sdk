import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the question. */
export const QuestionType = {
  Text: "TEXT",
  Singleselect: "SINGLESELECT",
  Numeric: "NUMERIC",
  Multiselect: "MULTISELECT",
  Datetime: "DATETIME",
} as const;
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType] | (string & {});

export const questionTypeSchema: EnumSchema<QuestionType> = s.enumOf<QuestionType>(QuestionType);
