import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricsDefinitionsMetadataRequest = {
  /** The updated name of the metric. */
  name?: string;
  /** The updated description of the metric. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsDefinitionsMetadataRequestSchema: Schema<MetricsDefinitionsMetadataRequest> =
  s.object<MetricsDefinitionsMetadataRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
