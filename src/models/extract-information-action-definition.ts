import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rulesExtractionDefinitionIdentifierSchema,
  type RulesExtractionDefinitionIdentifier,
} from "./rules-extraction-definition-identifier.js";

export type ExtractInformationActionDefinition = {
  /** The list of extraction definition identifiers that specify what data to extract. */
  rulesExtractionDefinitions: RulesExtractionDefinitionIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractInformationActionDefinitionSchema: Schema<ExtractInformationActionDefinition> =
  s.object<ExtractInformationActionDefinition>(
    {
      rulesExtractionDefinitions: s.array(s.lazy(() => rulesExtractionDefinitionIdentifierSchema)),
      _keysMap: {
        rulesExtractionDefinitions: "RulesExtractionDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
