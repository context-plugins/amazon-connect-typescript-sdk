import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactSearchSummarySchema, type ContactSearchSummary } from "./contact-search-summary.js";

export type SearchContactsResponse = {
  /** Information about the contacts. */
  contacts: ContactSearchSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of contacts which matched your search query. */
  totalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchContactsResponseSchema: Schema<SearchContactsResponse> = s.object<SearchContactsResponse>(
  {
    contacts: s.array(s.lazy(() => contactSearchSummarySchema)),
    nextToken: s.optional(s.string()),
    totalCount: s.optional(s.int()),
    _keysMap: {
      contacts: "Contacts",
      nextToken: "NextToken",
      totalCount: "TotalCount",
    },
  },
  { additionalProperties: s.json() },
);
