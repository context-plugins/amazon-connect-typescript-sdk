import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vocabularySchema, type Vocabulary } from "./vocabulary.js";

export type DescribeVocabularyResponse = {
  vocabulary: Vocabulary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeVocabularyResponseSchema: Schema<DescribeVocabularyResponse> =
  s.object<DescribeVocabularyResponse>(
    {
      vocabulary: vocabularySchema,
      _keysMap: {
        vocabulary: "Vocabulary",
      },
    },
    { additionalProperties: s.json() },
  );
