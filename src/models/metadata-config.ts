import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataConfig = {
  /**
   * A list of metadata column names from your Items dataset to include in the recommendation
   * response.
   */
  metadataColumns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataConfigSchema: Schema<MetadataConfig> = s.object<MetadataConfig>(
  {
    metadataColumns: s.optional(s.array(s.string())),
    _keysMap: {
      metadataColumns: "MetadataColumns",
    },
  },
  { additionalProperties: s.json() },
);
