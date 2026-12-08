import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSearchSummarySchema, type RuleSearchSummary } from "./rule-search-summary.js";

export type SearchRulesResponse = {
  /** Information about the rules. */
  rules: RuleSearchSummary[];
  /** The total number of rules which matched your search query. */
  approximateTotalCount?: number;
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRulesResponseSchema: Schema<SearchRulesResponse> = s.object<SearchRulesResponse>(
  {
    rules: s.array(s.lazy(() => ruleSearchSummarySchema)),
    approximateTotalCount: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      rules: "Rules",
      approximateTotalCount: "ApproximateTotalCount",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
