import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultVocabularySchema, type DefaultVocabulary } from "./default-vocabulary.js";

export type ListDefaultVocabulariesResponse = {
  /** A list of default vocabularies. */
  defaultVocabularyList: DefaultVocabulary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDefaultVocabulariesResponseSchema: Schema<ListDefaultVocabulariesResponse> =
  s.object<ListDefaultVocabulariesResponse>(
    {
      defaultVocabularyList: s.array(s.lazy(() => defaultVocabularySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        defaultVocabularyList: "DefaultVocabularyList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
