import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";

export type DefaultVocabulary = {
  /**
   * The identifier of the Connect Customer instance. You can find the instance ID in the Amazon
   * Resource Name (ARN) of the instance.
   */
  instanceId: string;
  /**
   * The language code of the vocabulary entries. For a list of languages and their corresponding
   * language codes, see What is Amazon Transcribe?
   */
  languageCode: LanguageCode;
  /** The identifier of the custom vocabulary. */
  vocabularyId: string;
  /** A unique name of the custom vocabulary. */
  vocabularyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultVocabularySchema: Schema<DefaultVocabulary> = s.object<DefaultVocabulary>(
  {
    instanceId: s.string(),
    languageCode: languageCodeSchema,
    vocabularyId: s.string(),
    vocabularyName: s.string(),
    _keysMap: {
      instanceId: "InstanceId",
      languageCode: "LanguageCode",
      vocabularyId: "VocabularyId",
      vocabularyName: "VocabularyName",
    },
  },
  { additionalProperties: s.json() },
);
