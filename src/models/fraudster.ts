import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Fraudster = {
  /** The identifier of the domain that contains the fraudster. */
  domainId?: string;
  /** The service-generated identifier for the fraudster. */
  generatedFraudsterId?: string;
  /** The timestamp of when Voice ID identified the fraudster. */
  createdAt?: Date;
  /** The identifier of the watchlists the fraudster is a part of. */
  watchlistIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudsterSchema: Schema<Fraudster> = s.object<Fraudster>(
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
