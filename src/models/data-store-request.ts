import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataStoreRequest = {
  /** Enabled: Set to true to enabled data store for this domain. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataStoreRequestSchema: Schema<DataStoreRequest> = s.object<DataStoreRequest>(
  {
    enabled: s.optional(s.boolean()),
    _keysMap: {
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
