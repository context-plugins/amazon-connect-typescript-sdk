import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaConcurrencySchema, type MediaConcurrency } from "./media-concurrency.js";

export type RoutingProfilesConcurrencyRequest = {
  /** The channels that agents can handle in the Contact Control Panel (CCP). */
  mediaConcurrencies: MediaConcurrency[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingProfilesConcurrencyRequestSchema: Schema<RoutingProfilesConcurrencyRequest> =
  s.object<RoutingProfilesConcurrencyRequest>(
    {
      mediaConcurrencies: s.array(s.lazy(() => mediaConcurrencySchema)),
      _keysMap: {
        mediaConcurrencies: "MediaConcurrencies",
      },
    },
    { additionalProperties: s.json() },
  );
