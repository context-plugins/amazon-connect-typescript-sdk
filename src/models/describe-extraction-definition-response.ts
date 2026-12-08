import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionDefinitionSchema, type ExtractionDefinition } from "./extraction-definition.js";

export type DescribeExtractionDefinitionResponse = {
  extractionDefinition: ExtractionDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExtractionDefinitionResponseSchema: Schema<DescribeExtractionDefinitionResponse> =
  s.object<DescribeExtractionDefinitionResponse>(
    {
      extractionDefinition: extractionDefinitionSchema,
      _keysMap: {
        extractionDefinition: "ExtractionDefinition",
      },
    },
    { additionalProperties: s.json() },
  );
