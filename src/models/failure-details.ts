import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailureDetails = {
  /** An HTTP status code representing the nature of the error. */
  statusCode?: number;
  /** A description of the error that caused the batch job failure. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDetailsSchema: Schema<FailureDetails> = s.object<FailureDetails>(
  {
    statusCode: s.optional(s.int()),
    message: s.optional(s.string()),
    _keysMap: {
      statusCode: "StatusCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
