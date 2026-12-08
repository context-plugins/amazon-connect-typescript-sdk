import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExtractionDefinitionResponse = {
  /** The Amazon Resource Name (ARN) of the extraction definition. */
  extractionDefinitionArn: string;
  /** The identifier of the extraction definition. */
  extractionDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExtractionDefinitionResponseSchema: Schema<CreateExtractionDefinitionResponse> =
  s.object<CreateExtractionDefinitionResponse>(
    {
      extractionDefinitionArn: s.string(),
      extractionDefinitionId: s.string(),
      _keysMap: {
        extractionDefinitionArn: "ExtractionDefinitionArn",
        extractionDefinitionId: "ExtractionDefinitionId",
      },
    },
    { additionalProperties: s.json() },
  );
