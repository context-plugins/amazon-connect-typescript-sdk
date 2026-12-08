import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultVocabularyRequest = {
  /** The identifier of the custom vocabulary. If this is empty, the default is set to none. */
  vocabularyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultVocabularyRequestSchema: Schema<DefaultVocabularyRequest> =
  s.object<DefaultVocabularyRequest>(
    {
      vocabularyId: s.optional(s.string()),
      _keysMap: {
        vocabularyId: "VocabularyId",
      },
    },
    { additionalProperties: s.json() },
  );
