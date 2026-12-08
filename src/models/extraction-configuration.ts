import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  extractionDefinitionNotFoundBehaviorSchema,
  type ExtractionDefinitionNotFoundBehavior,
} from "./extraction-definition-not-found-behavior.js";

export type ExtractionConfiguration = {
  /**
   * The prompt hint that guides the extraction. This text tells the generative AI model what data
   * to look for in the customer interaction.
   */
  promptHint: string;
  notFoundBehavior?: ExtractionDefinitionNotFoundBehavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extractionConfigurationSchema: Schema<ExtractionConfiguration> =
  s.object<ExtractionConfiguration>(
    {
      promptHint: s.string(),
      notFoundBehavior: s.optional(s.lazy(() => extractionDefinitionNotFoundBehaviorSchema)),
      _keysMap: {
        promptHint: "PromptHint",
        notFoundBehavior: "NotFoundBehavior",
      },
    },
    { additionalProperties: s.json() },
  );
