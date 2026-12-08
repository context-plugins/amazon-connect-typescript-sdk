import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CaseRuleError = {
  /** The case rule identifier that caused the error. */
  id: string;
  /** Error code from getting a case rule. */
  errorCode: string;
  /** Error message from getting a case rule. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseRuleErrorSchema: Schema<CaseRuleError> = s.object<CaseRuleError>(
  {
    id: s.string(),
    errorCode: s.string(),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
