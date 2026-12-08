import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { watchlistSummarySchema, type WatchlistSummary } from "./watchlist-summary.js";

export type ListWatchlistsResponse = {
  /** A list that contains details about each watchlist in the Amazon Web Services account. */
  watchlistSummaries?: WatchlistSummary[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWatchlistsResponseSchema: Schema<ListWatchlistsResponse> = s.object<ListWatchlistsResponse>(
  {
    watchlistSummaries: s.optional(s.array(s.lazy(() => watchlistSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      watchlistSummaries: "WatchlistSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
