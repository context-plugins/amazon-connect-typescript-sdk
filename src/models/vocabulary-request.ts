import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";

export type VocabularyRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs. If a create request is received more
   * than once with same client token, subsequent requests return the previous response without
   * creating a vocabulary again.
   */
  clientToken?: string;
  /** A unique name of the custom vocabulary. */
  vocabularyName: string;
  /**
   * The language code of the vocabulary entries. For a list of languages and their corresponding
   * language codes, see What is Amazon Transcribe?
   */
  languageCode: LanguageCode;
  /**
   * The content of the custom vocabulary in plain-text format with a table of values. Each row in
   * the table represents a word or a phrase, described with Phrase, IPA, SoundsLike, and DisplayAs
   * fields. Separate the fields with TAB characters. The size limit is 50KB. For more information,
   * see Create a custom vocabulary using a table.
   */
  content: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularyRequestSchema: Schema<VocabularyRequest> = s.object<VocabularyRequest>(
  {
    clientToken: s.optional(s.string()),
    vocabularyName: s.string(),
    languageCode: languageCodeSchema,
    content: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      clientToken: "ClientToken",
      vocabularyName: "VocabularyName",
      languageCode: "LanguageCode",
      content: "Content",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
