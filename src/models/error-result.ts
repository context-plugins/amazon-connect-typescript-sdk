import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ErrorResult = {
  /** The error code. */
  errorCode?: string;
  /** The corresponding error message for the error code. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorResultSchema: Schema<ErrorResult> = s.object<ErrorResult>(
  {
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
    },
  },
  { additionalProperties: s.json() },
);
