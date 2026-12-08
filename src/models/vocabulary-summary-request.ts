import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";
import { stateCreationinprogressSchema, type StateCreationinprogress } from "./state-creationinprogress.js";

export type VocabularySummaryRequest = {
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The current state of the custom vocabulary. */
  state?: StateCreationinprogress;
  /** The starting pattern of the name of the vocabulary. */
  nameStartsWith?: string;
  /**
   * The language code of the vocabulary entries. For a list of languages and their corresponding
   * language codes, see What is Amazon Transcribe?
   */
  languageCode?: LanguageCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularySummaryRequestSchema: Schema<VocabularySummaryRequest> =
  s.object<VocabularySummaryRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateCreationinprogressSchema)),
      nameStartsWith: s.optional(s.string()),
      languageCode: s.optional(s.lazy(() => languageCodeSchema)),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        state: "State",
        nameStartsWith: "NameStartsWith",
        languageCode: "LanguageCode",
      },
    },
    { additionalProperties: s.json() },
  );
