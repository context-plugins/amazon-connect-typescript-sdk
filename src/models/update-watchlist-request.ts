import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateWatchlistRequest = {
  /** The identifier of the domain that contains the watchlist. */
  domainId: string;
  /** The identifier of the watchlist to be updated. */
  watchlistId: string;
  /** The name of the watchlist. */
  name?: string;
  /** A brief description about this watchlist. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWatchlistRequestSchema: Schema<UpdateWatchlistRequest> = s.object<UpdateWatchlistRequest>(
  {
    domainId: s.string(),
    watchlistId: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      domainId: "DomainId",
      watchlistId: "WatchlistId",
      name: "Name",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
