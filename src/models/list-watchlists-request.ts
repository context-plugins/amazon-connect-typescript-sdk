import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListWatchlistsRequest = {
  /** The identifier of the domain. */
  domainId: string;
  /**
   * The maximum number of results that are returned per call. You can use NextToken to obtain more
   * pages of results. The default is 100; the maximum allowed page size is also 100.
   */
  maxResults?: number;
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWatchlistsRequestSchema: Schema<ListWatchlistsRequest> = s.object<ListWatchlistsRequest>(
  {
    domainId: s.string(),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      domainId: "DomainId",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
