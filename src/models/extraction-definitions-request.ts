import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionConfigurationSchema, type ExtractionConfiguration } from "./extraction-configuration.js";
import {
  extractionDefinitionDisplaySchema,
  type ExtractionDefinitionDisplay,
} from "./extraction-definition-display.js";

export type ExtractionDefinitionsRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field.
   */
  clientToken?: string;
  /** A unique name of the extraction definition. */
  name: string;
  extractionConfiguration: ExtractionConfiguration;
  display?: ExtractionDefinitionDisplay;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionsRequestSchema: Schema<ExtractionDefinitionsRequest> =
  s.object<ExtractionDefinitionsRequest>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      extractionConfiguration: extractionConfigurationSchema,
      display: s.optional(s.lazy(() => extractionDefinitionDisplaySchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientToken: "ClientToken",
        name: "Name",
        extractionConfiguration: "ExtractionConfiguration",
        display: "Display",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
