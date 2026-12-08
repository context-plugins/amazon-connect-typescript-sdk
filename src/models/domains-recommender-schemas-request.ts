import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DomainsRecommenderSchemasRequest = {
  /**
   * A map of dataset type to column definitions that specifies which data columns to include in the
   * schema. The _webAnalytics and _catalogItem keys are supported.
   */
  fields: Record<string, unknown>;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsRecommenderSchemasRequestSchema: Schema<DomainsRecommenderSchemasRequest> =
  s.object<DomainsRecommenderSchemasRequest>(
    {
      fields: s.record(s.string(), s.unknown()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        fields: "Fields",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
