import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";
import { stateCreationinprogressSchema, type StateCreationinprogress } from "./state-creationinprogress.js";

export type Vocabulary = {
  /** A unique name of the custom vocabulary. */
  name: string;
  /** The identifier of the custom vocabulary. */
  id: string;
  /** The Amazon Resource Name (ARN) of the custom vocabulary. */
  arn: string;
  /**
   * The language code of the vocabulary entries. For a list of languages and their corresponding
   * language codes, see What is Amazon Transcribe?
   */
  languageCode: LanguageCode;
  /** The current state of the custom vocabulary. */
  state: StateCreationinprogress;
  /** The timestamp when the custom vocabulary was last modified. */
  lastModifiedTime: Date;
  /** The reason why the custom vocabulary was not created. */
  failureReason?: string;
  /**
   * The content of the custom vocabulary in plain-text format with a table of values. Each row in
   * the table represents a word or a phrase, described with Phrase, IPA, SoundsLike, and DisplayAs
   * fields. Separate the fields with TAB characters. For more information, see Create a custom
   * vocabulary using a table.
   */
  content?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularySchema: Schema<Vocabulary> = s.object<Vocabulary>(
  {
    name: s.string(),
    id: s.string(),
    arn: s.string(),
    languageCode: languageCodeSchema,
    state: stateCreationinprogressSchema,
    lastModifiedTime: s.dateTime(),
    failureReason: s.optional(s.string()),
    content: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      id: "Id",
      arn: "Arn",
      languageCode: "LanguageCode",
      state: "State",
      lastModifiedTime: "LastModifiedTime",
      failureReason: "FailureReason",
      content: "Content",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
