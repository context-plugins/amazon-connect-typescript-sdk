import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemTypeFilterSchema, type RelatedItemTypeFilter } from "./related-item-type-filter.js";
import {
  searchAllRelatedItemsSortSchema,
  type SearchAllRelatedItemsSort,
} from "./search-all-related-items-sort.js";

export type DomainsRelatedItemsSearchRequest = {
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /**
   * The list of types of related items and their parameters to use for filtering. The filters work
   * as an OR condition: caller gets back related items that match any of the specified filter
   * types.
   */
  filters?: RelatedItemTypeFilter[];
  /**
   * A structured set of sort terms to specify the order in which related items should be returned.
   * Supports sorting by association time or case ID. The sorts work in the order specified: first
   * sort term takes precedence over subsequent terms.
   */
  sorts?: SearchAllRelatedItemsSort[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRelatedItemsSearchRequestSchema: Schema<DomainsRelatedItemsSearchRequest> =
  s.object<DomainsRelatedItemsSearchRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => relatedItemTypeFilterSchema))),
      sorts: s.optional(s.array(s.lazy(() => searchAllRelatedItemsSortSchema))),
    },
    { additionalProperties: s.json() },
  );
