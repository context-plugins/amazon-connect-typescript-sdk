import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleErrorSchema, type CaseRuleError } from "./case-rule-error.js";
import { getCaseRuleResponseSchema, type GetCaseRuleResponse } from "./get-case-rule-response.js";

export type BatchGetCaseRuleResponse = {
  /** A list of detailed case rule information. */
  caseRules: GetCaseRuleResponse[];
  /** A list of case rule errors. */
  errors: CaseRuleError[];
  /** A list of unprocessed case rule identifiers. */
  unprocessedCaseRules?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetCaseRuleResponseSchema: Schema<BatchGetCaseRuleResponse> =
  s.object<BatchGetCaseRuleResponse>(
    {
      caseRules: s.array(s.lazy(() => getCaseRuleResponseSchema)),
      errors: s.array(s.lazy(() => caseRuleErrorSchema)),
      unprocessedCaseRules: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
