import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { caseFilterSchema, type CaseFilter } from "./case-filter.js";
import { casesSortSchema, type CasesSort } from "./cases-sort.js";
import { fieldIdentifierSchema, type FieldIdentifier } from "./field-identifier.js";

export type DomainsCasesSearchRequest = {
  /** The maximum number of cases to return. When no value is provided, 25 is the default. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** A word or phrase used to perform a quick search. */
  searchTerm?: string;
  /** Exactly one member is set. */
  filter?: CaseFilter;
  /**
   * A list of sorts where each sort specifies a field and their sort order to be applied to the
   * results.
   */
  sorts?: CasesSort[];
  /** The list of field identifiers to be returned as part of the response. */
  fields?: FieldIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesSearchRequestSchema: Schema<DomainsCasesSearchRequest> =
  s.object<DomainsCasesSearchRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      searchTerm: s.optional(s.string()),
      filter: s.optional(s.lazy(() => caseFilterSchema)),
      sorts: s.optional(s.array(s.lazy(() => casesSortSchema))),
      fields: s.optional(s.array(s.lazy(() => fieldIdentifierSchema))),
    },
    { additionalProperties: s.json() },
  );
