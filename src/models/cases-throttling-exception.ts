import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesThrottlingException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesThrottlingExceptionSchema: Schema<CasesThrottlingException> =
  s.object<CasesThrottlingException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
