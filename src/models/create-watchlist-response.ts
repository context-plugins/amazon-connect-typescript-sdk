import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { watchlistSchema, type Watchlist } from "./watchlist.js";

export type CreateWatchlistResponse = {
  watchlist?: Watchlist;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWatchlistResponseSchema: Schema<CreateWatchlistResponse> =
  s.object<CreateWatchlistResponse>(
    {
      watchlist: s.optional(s.lazy(() => watchlistSchema)),
      _keysMap: {
        watchlist: "Watchlist",
      },
    },
    { additionalProperties: s.json() },
  );
