import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageCodeSchema, type LanguageCode } from "./language-code.js";

export type DefaultVocabularySummaryRequest = {
  /**
   * The language code of the vocabulary entries. For a list of languages and their corresponding
   * language codes, see What is Amazon Transcribe?
   */
  languageCode?: LanguageCode;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultVocabularySummaryRequestSchema: Schema<DefaultVocabularySummaryRequest> =
  s.object<DefaultVocabularySummaryRequest>(
    {
      languageCode: s.optional(s.lazy(() => languageCodeSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        languageCode: "LanguageCode",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
