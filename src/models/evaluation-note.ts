import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationNote = {
  /**
   * The note for an item (section or question) in a contact evaluation. Even though a note in an
   * evaluation can have up to 3072 chars, there is also a limit on the total number of chars for
   * all the notes in the evaluation combined. Assuming there are N questions in the evaluation
   * being submitted, then the max char limit for all notes combined is N x 1024.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationNoteSchema: Schema<EvaluationNote> = s.object<EvaluationNote>(
  {
    value: s.optional(s.string()),
    _keysMap: {
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
