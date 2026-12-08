import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldError = {
  /** The field identifier that caused the error. */
  id: string;
  /** The error code from getting a field. */
  errorCode: string;
  /** The error message from getting a field. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldErrorSchema: Schema<FieldError> = s.object<FieldError>(
  {
    id: s.string(),
    errorCode: s.string(),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
