import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTableSearchCriteriaSchema, type DataTableSearchCriteria } from "./data-table-search-criteria.js";
import { dataTableSearchFilterSchema, type DataTableSearchFilter } from "./data-table-search-filter.js";

export type SearchDataTablesRequest = {
  /** The unique identifier for the Amazon Connect instance to search within. */
  instanceId: string;
  /** Specify the pagination token from a previous request to retrieve the next page of results. */
  nextToken?: string;
  /** The maximum number of data tables to return in one page of results. */
  maxResults?: number;
  searchFilter?: DataTableSearchFilter;
  searchCriteria?: DataTableSearchCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchDataTablesRequestSchema: Schema<SearchDataTablesRequest> =
  s.object<SearchDataTablesRequest>(
    {
      instanceId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      searchFilter: s.optional(s.lazy(() => dataTableSearchFilterSchema)),
      searchCriteria: s.optional(s.lazy(() => dataTableSearchCriteriaSchema)),
      _keysMap: {
        instanceId: "InstanceId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        searchFilter: "SearchFilter",
        searchCriteria: "SearchCriteria",
      },
    },
    { additionalProperties: s.json() },
  );
