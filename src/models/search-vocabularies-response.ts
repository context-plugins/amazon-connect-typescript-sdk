import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vocabularySummarySchema, type VocabularySummary } from "./vocabulary-summary.js";

export type SearchVocabulariesResponse = {
  /** The list of the available custom vocabularies. */
  vocabularySummaryList?: VocabularySummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchVocabulariesResponseSchema: Schema<SearchVocabulariesResponse> =
  s.object<SearchVocabulariesResponse>(
    {
      vocabularySummaryList: s.optional(s.array(s.lazy(() => vocabularySummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        vocabularySummaryList: "VocabularySummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
