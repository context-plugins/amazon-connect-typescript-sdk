import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateWatchlistRequest = {
  /** The identifier of the domain that contains the watchlist. */
  domainId: string;
  /** The name of the watchlist. */
  name: string;
  /** A brief description of this watchlist. */
  description?: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWatchlistRequestSchema: Schema<CreateWatchlistRequest> = s.object<CreateWatchlistRequest>(
  {
    domainId: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    _keysMap: {
      domainId: "DomainId",
      name: "Name",
      description: "Description",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
