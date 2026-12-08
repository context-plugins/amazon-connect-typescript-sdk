import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOptionError = {
  /** Error message from creating or updating field option. */
  message: string;
  /** Error code from creating or updating field option. */
  errorCode: string;
  /** The field option value that caused the error. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionErrorSchema: Schema<FieldOptionError> = s.object<FieldOptionError>(
  {
    message: s.string(),
    errorCode: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
