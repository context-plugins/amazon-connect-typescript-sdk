import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FraudsterSummary = {
  /** The identifier of the domain that contains the fraudster summary. */
  domainId?: string;
  /** The service-generated identifier for the fraudster. */
  generatedFraudsterId?: string;
  /** The timestamp of when the fraudster summary was created. */
  createdAt?: Date;
  /** The identifier of the watchlists the fraudster is a part of. */
  watchlistIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudsterSummarySchema: Schema<FraudsterSummary> = s.object<FraudsterSummary>(
  {
    domainId: s.optional(s.string()),
    generatedFraudsterId: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    watchlistIds: s.optional(s.array(s.string())),
    _keysMap: {
      domainId: "DomainId",
      generatedFraudsterId: "GeneratedFraudsterId",
      createdAt: "CreatedAt",
      watchlistIds: "WatchlistIds",
    },
  },
  { additionalProperties: s.json() },
);
