import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipantDetails = {
  /** Display name of the participant. */
  displayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantDetailsSchema: Schema<ParticipantDetails> = s.object<ParticipantDetails>(
  {
    displayName: s.string(),
    _keysMap: {
      displayName: "DisplayName",
    },
  },
  { additionalProperties: s.json() },
);
