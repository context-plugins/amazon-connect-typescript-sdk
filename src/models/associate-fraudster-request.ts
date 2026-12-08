import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateFraudsterRequest = {
  /** The identifier of the domain that contains the fraudster. */
  domainId: string;
  /** The identifier of the watchlist you want to associate with the fraudster. */
  watchlistId: string;
  /** The identifier of the fraudster to be associated with the watchlist. */
  fraudsterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateFraudsterRequestSchema: Schema<AssociateFraudsterRequest> =
  s.object<AssociateFraudsterRequest>(
    {
      domainId: s.string(),
      watchlistId: s.string(),
      fraudsterId: s.string(),
      _keysMap: {
        domainId: "DomainId",
        watchlistId: "WatchlistId",
        fraudsterId: "FraudsterId",
      },
    },
    { additionalProperties: s.json() },
  );
