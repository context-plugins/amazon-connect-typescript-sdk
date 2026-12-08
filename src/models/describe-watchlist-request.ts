import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeWatchlistRequest = {
  /** The identifier of the domain that contains the watchlist. */
  domainId: string;
  /** The identifier of the watchlist that you are describing. */
  watchlistId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWatchlistRequestSchema: Schema<DescribeWatchlistRequest> =
  s.object<DescribeWatchlistRequest>(
    {
      domainId: s.string(),
      watchlistId: s.string(),
      _keysMap: {
        domainId: "DomainId",
        watchlistId: "WatchlistId",
      },
    },
    { additionalProperties: s.json() },
  );
