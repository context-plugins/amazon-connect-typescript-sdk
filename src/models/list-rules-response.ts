import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSummarySchema, type RuleSummary } from "./rule-summary.js";

export type ListRulesResponse = {
  /** Summary information about a rule. */
  ruleSummaryList: RuleSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRulesResponseSchema: Schema<ListRulesResponse> = s.object<ListRulesResponse>(
  {
    ruleSummaryList: s.array(s.lazy(() => ruleSummarySchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      ruleSummaryList: "RuleSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
