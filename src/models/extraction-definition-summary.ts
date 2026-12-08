import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExtractionDefinitionSummary = {
  /** The name of the extraction definition. */
  name: string;
  /** The identifier of the extraction definition. */
  extractionDefinitionId: string;
  /** The Amazon Resource Name (ARN) of the extraction definition. */
  extractionDefinitionArn: string;
  /** The timestamp when the extraction definition was created. */
  createdTime: Date;
  /** The timestamp when the extraction definition was last updated. */
  lastUpdatedTime: Date;
  /** The Amazon Resource Name (ARN) of the user who last updated the extraction definition. */
  lastUpdatedBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionDefinitionSummarySchema: Schema<ExtractionDefinitionSummary> =
  s.object<ExtractionDefinitionSummary>(
    {
      name: s.string(),
      extractionDefinitionId: s.string(),
      extractionDefinitionArn: s.string(),
      createdTime: s.dateTime(),
      lastUpdatedTime: s.dateTime(),
      lastUpdatedBy: s.string(),
      _keysMap: {
        name: "Name",
        extractionDefinitionId: "ExtractionDefinitionId",
        extractionDefinitionArn: "ExtractionDefinitionArn",
        createdTime: "CreatedTime",
        lastUpdatedTime: "LastUpdatedTime",
        lastUpdatedBy: "LastUpdatedBy",
      },
    },
    { additionalProperties: s.json() },
  );
