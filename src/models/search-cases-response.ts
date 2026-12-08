import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchCasesResponseItemSchema, type SearchCasesResponseItem } from "./search-cases-response-item.js";

export type SearchCasesResponse = {
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /**
   * A list of case documents where each case contains the properties CaseId and Fields where each
   * field is a complex union structure.
   */
  cases: SearchCasesResponseItem[];
  /** The total number of cases that matched the search criteria. */
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchCasesResponseSchema: Schema<SearchCasesResponse> = s.object<SearchCasesResponse>(
  {
    nextToken: s.optional(s.string()),
    cases: s.array(s.lazy(() => searchCasesResponseItemSchema)),
    totalCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
