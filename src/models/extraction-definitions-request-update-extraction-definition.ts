import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionConfigurationSchema, type ExtractionConfiguration } from "./extraction-configuration.js";
import {
  extractionDefinitionDisplaySchema,
  type ExtractionDefinitionDisplay,
} from "./extraction-definition-display.js";

export type ExtractionDefinitionsRequestUpdateExtractionDefinition = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field.
   */
  clientToken?: string;
  /** The name of the extraction definition. */
  name: string;
  extractionConfiguration: ExtractionConfiguration;
  display?: ExtractionDefinitionDisplay;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionsRequestUpdateExtractionDefinitionSchema: Schema<ExtractionDefinitionsRequestUpdateExtractionDefinition> =
  s.object<ExtractionDefinitionsRequestUpdateExtractionDefinition>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      extractionConfiguration: extractionConfigurationSchema,
      display: s.optional(s.lazy(() => extractionDefinitionDisplaySchema)),
      _keysMap: {
        clientToken: "ClientToken",
        name: "Name",
        extractionConfiguration: "ExtractionConfiguration",
        display: "Display",
      },
    },
    { additionalProperties: s.json() },
  );
