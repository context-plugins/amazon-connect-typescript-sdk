import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluationAnswerData = {
  /** The string value for an answer in a contact evaluation. */
  stringValue?: string;
  /** The numeric value for an answer in a contact evaluation. */
  numericValue?: number;
  /** String values provided as answers to evaluation questions. */
  stringValues?: string[];
  /** Date and time value provided as an answer to an evaluation question. */
  dateTimeValue?: string;
  /** The flag to mark the question as not applicable. */
  notApplicable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationAnswerDataSchema: Schema<EvaluationAnswerData> = s.object<EvaluationAnswerData>(
  {
    stringValue: s.optional(s.string()),
    numericValue: s.optional(s.float64()),
    stringValues: s.optional(s.array(s.string())),
    dateTimeValue: s.optional(s.string()),
    notApplicable: s.optional(s.boolean()),
    _keysMap: {
      stringValue: "StringValue",
      numericValue: "NumericValue",
      stringValues: "StringValues",
      dateTimeValue: "DateTimeValue",
      notApplicable: "NotApplicable",
    },
  },
  { additionalProperties: s.json() },
);
