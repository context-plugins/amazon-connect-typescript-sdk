import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesAccessDeniedExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesAccessDeniedExceptionErrorSchema: Schema<CasesAccessDeniedExceptionError> =
  s.object<CasesAccessDeniedExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
