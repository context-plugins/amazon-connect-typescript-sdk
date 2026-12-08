import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesConflictExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesConflictExceptionErrorSchema: Schema<CasesConflictExceptionError> =
  s.object<CasesConflictExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
