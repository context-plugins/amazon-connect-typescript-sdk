import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteWatchlistRequest = {
  /** The identifier of the domain that contains the watchlist. */
  domainId: string;
  /** The identifier of the watchlist to be deleted. */
  watchlistId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteWatchlistRequestSchema: Schema<DeleteWatchlistRequest> = s.object<DeleteWatchlistRequest>(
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
