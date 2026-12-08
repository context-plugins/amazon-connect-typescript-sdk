import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProblemDetail = {
  /** The problem detail's message. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const problemDetailSchema: Schema<ProblemDetail> = s.object<ProblemDetail>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
