import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataIntegrationSummary = {
  /** The Amazon Resource Name (ARN) of the DataIntegration. */
  arn?: string;
  /** The name of the DataIntegration. */
  name?: string;
  /** The URI of the data source. */
  sourceUri?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataIntegrationSummarySchema: Schema<DataIntegrationSummary> = s.object<DataIntegrationSummary>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    sourceUri: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      sourceUri: "SourceURI",
    },
  },
  { additionalProperties: s.json() },
);
