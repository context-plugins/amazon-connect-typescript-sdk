import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { extractionConfigurationSchema, type ExtractionConfiguration } from "./extraction-configuration.js";
import {
  extractionDefinitionDisplaySchema,
  type ExtractionDefinitionDisplay,
} from "./extraction-definition-display.js";

export type ExtractionDefinition = {
  /** The name of the extraction definition. */
  name: string;
  /** The identifier of the extraction definition. */
  extractionDefinitionId: string;
  /** The Amazon Resource Name (ARN) of the extraction definition. */
  extractionDefinitionArn: string;
  extractionConfiguration: ExtractionConfiguration;
  display?: ExtractionDefinitionDisplay;
  /** The timestamp when the extraction definition was created. */
  createdTime: Date;
  /** The timestamp when the extraction definition was last updated. */
  lastUpdatedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the extraction definition. */
  lastUpdatedBy: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionSchema: Schema<ExtractionDefinition> = s.object<ExtractionDefinition>(
  {
    name: s.string(),
    extractionDefinitionId: s.string(),
    extractionDefinitionArn: s.string(),
    extractionConfiguration: extractionConfigurationSchema,
    display: s.optional(s.lazy(() => extractionDefinitionDisplaySchema)),
    createdTime: s.dateTime(),
    lastUpdatedTime: s.dateTime(),
    lastUpdatedBy: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      extractionDefinitionId: "ExtractionDefinitionId",
      extractionDefinitionArn: "ExtractionDefinitionArn",
      extractionConfiguration: "ExtractionConfiguration",
      display: "Display",
      createdTime: "CreatedTime",
      lastUpdatedTime: "LastUpdatedTime",
      lastUpdatedBy: "LastUpdatedBy",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
