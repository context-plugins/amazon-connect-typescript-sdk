import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RulesExtractionDefinitionIdentifier = {
  /** The identifier of the extraction definition. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesExtractionDefinitionIdentifierSchema: Schema<RulesExtractionDefinitionIdentifier> =
  s.object<RulesExtractionDefinitionIdentifier>(
    {
      identifier: s.string(),
      _keysMap: {
        identifier: "Identifier",
      },
    },
    { additionalProperties: s.json() },
  );
