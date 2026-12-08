import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { readinessSchema, type Readiness } from "./readiness.js";

export type DataStoreResponse = {
  /** True if data store is enabled for this domain */
  enabled?: boolean;
  readiness?: Readiness;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataStoreResponseSchema: Schema<DataStoreResponse> = s.object<DataStoreResponse>(
  {
    enabled: s.optional(s.boolean()),
    readiness: s.optional(s.lazy(() => readinessSchema)),
    _keysMap: {
      enabled: "Enabled",
      readiness: "Readiness",
    },
  },
  { additionalProperties: s.json() },
);
