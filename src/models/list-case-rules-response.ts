import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseRuleSummarySchema, type CaseRuleSummary } from "./case-rule-summary.js";

export type ListCaseRulesResponse = {
  /** A list of field summary objects. */
  caseRules: CaseRuleSummary[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCaseRulesResponseSchema: Schema<ListCaseRulesResponse> = s.object<ListCaseRulesResponse>(
  {
    caseRules: s.array(s.lazy(() => caseRuleSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
