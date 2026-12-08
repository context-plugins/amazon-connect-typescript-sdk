import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateFraudsterRequest = {
  /** The identifier of the domain that contains the fraudster. */
  domainId: string;
  /** The identifier of the watchlist that you want to disassociate from the fraudster. */
  watchlistId: string;
  /** The identifier of the fraudster to be disassociated from the watchlist. */
  fraudsterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateFraudsterRequestSchema: Schema<DisassociateFraudsterRequest> =
  s.object<DisassociateFraudsterRequest>(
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
