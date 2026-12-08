import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemTypeFilterSchema, type RelatedItemTypeFilter } from "./related-item-type-filter.js";

export type DomainsCasesRelatedItemsSearchRequest = {
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The list of types of related items and their parameters to use for filtering. */
  filters?: RelatedItemTypeFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesRelatedItemsSearchRequestSchema: Schema<DomainsCasesRelatedItemsSearchRequest> =
  s.object<DomainsCasesRelatedItemsSearchRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => relatedItemTypeFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
