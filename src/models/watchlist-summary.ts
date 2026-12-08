import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WatchlistSummary = {
  /** The identifier of the domain that contains the watchlist. */
  domainId?: string;
  /** The identifier of the watchlist. */
  watchlistId?: string;
  /** The name for the watchlist. */
  name?: string;
  /** The description of the watchlist. */
  description?: string;
  /** Whether the specified watchlist is the default watchlist of a domain. */
  defaultWatchlist?: boolean;
  /** The timestamp of when the watchlist was created. */
  createdAt?: Date;
  /** The timestamp of when the watchlist was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const watchlistSummarySchema: Schema<WatchlistSummary> = s.object<WatchlistSummary>(
  {
    domainId: s.optional(s.string()),
    watchlistId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    defaultWatchlist: s.optional(s.boolean()),
    createdAt: s.optional(s.dateTime()),
    updatedAt: s.optional(s.dateTime()),
    _keysMap: {
      domainId: "DomainId",
      watchlistId: "WatchlistId",
      name: "Name",
      description: "Description",
      defaultWatchlist: "DefaultWatchlist",
      createdAt: "CreatedAt",
      updatedAt: "UpdatedAt",
    },
  },
  { additionalProperties: s.json() },
);
