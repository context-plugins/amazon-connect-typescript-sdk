import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesConflictException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesConflictExceptionSchema: Schema<CasesConflictException> = s.object<CasesConflictException>(
  {
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
