import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WatchlistDetails = {
  /** The identifier of the default watchlist. */
  defaultWatchlistId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const watchlistDetailsSchema: Schema<WatchlistDetails> = s.object<WatchlistDetails>(
  {
    defaultWatchlistId: s.string(),
    _keysMap: {
      defaultWatchlistId: "DefaultWatchlistId",
    },
  },
  { additionalProperties: s.json() },
);
