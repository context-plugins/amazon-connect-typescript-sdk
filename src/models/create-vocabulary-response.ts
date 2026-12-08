import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateCreationinprogressSchema, type StateCreationinprogress } from "./state-creationinprogress.js";

export type CreateVocabularyResponse = {
  /** The Amazon Resource Name (ARN) of the custom vocabulary. */
  vocabularyArn: string;
  /** The identifier of the custom vocabulary. */
  vocabularyId: string;
  /** The current state of the custom vocabulary. */
  state: StateCreationinprogress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createVocabularyResponseSchema: Schema<CreateVocabularyResponse> =
  s.object<CreateVocabularyResponse>(
    {
      vocabularyArn: s.string(),
      vocabularyId: s.string(),
      state: stateCreationinprogressSchema,
      _keysMap: {
        vocabularyArn: "VocabularyArn",
        vocabularyId: "VocabularyId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
