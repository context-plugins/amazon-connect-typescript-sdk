import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidStateException = {
  message: string;
  xAmzErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidStateExceptionSchema: Schema<InvalidStateException> = s.object<InvalidStateException>(
  {
    message: s.string(),
    xAmzErrorType: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
