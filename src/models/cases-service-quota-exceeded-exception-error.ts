import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesServiceQuotaExceededExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesServiceQuotaExceededExceptionErrorSchema: Schema<CasesServiceQuotaExceededExceptionError> =
  s.object<CasesServiceQuotaExceededExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
