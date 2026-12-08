import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistrationConfig = {
  /**
   * The action to take when a fraudster is identified as a duplicate. The default action is SKIP,
   * which skips registering the duplicate fraudster. Setting the value to REGISTER_AS_NEW always
   * registers a new fraudster into the specified domain.
   */
  duplicateRegistrationAction?: string;
  /**
   * The minimum similarity score between the new and old fraudsters in order to consider the new
   * fraudster a duplicate.
   */
  fraudsterSimilarityThreshold?: number;
  /**
   * The identifiers of watchlists that a fraudster is registered to. If a watchlist isn't provided,
   * the fraudsters are registered to the default watchlist.
   */
  watchlistIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registrationConfigSchema: Schema<RegistrationConfig> = s.object<RegistrationConfig>(
  {
    duplicateRegistrationAction: s.optional(s.string()),
    fraudsterSimilarityThreshold: s.optional(s.int()),
    watchlistIds: s.optional(s.array(s.string())),
    _keysMap: {
      duplicateRegistrationAction: "DuplicateRegistrationAction",
      fraudsterSimilarityThreshold: "FraudsterSimilarityThreshold",
      watchlistIds: "WatchlistIds",
    },
  },
  { additionalProperties: s.json() },
);
