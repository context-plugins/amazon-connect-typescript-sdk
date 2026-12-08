import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";
import { stateCreationinprogressSchema, type StateCreationinprogress } from "./state-creationinprogress.js";

export type VocabularySummary = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularySummarySchema: Schema<VocabularySummary> = s.object<VocabularySummary>(
  {
    name: s.string(),
    id: s.string(),
    arn: s.string(),
    languageCode: languageCodeSchema,
    state: stateCreationinprogressSchema,
    lastModifiedTime: s.dateTime(),
    failureReason: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      id: "Id",
      arn: "Arn",
      languageCode: "LanguageCode",
      state: "State",
      lastModifiedTime: "LastModifiedTime",
      failureReason: "FailureReason",
    },
  },
  { additionalProperties: s.json() },
);
