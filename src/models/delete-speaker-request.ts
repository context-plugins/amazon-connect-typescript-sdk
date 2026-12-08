import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSpeakerRequest = {
  /** The identifier of the domain that contains the speaker. */
  domainId: string;
  /** The identifier of the speaker you want to delete. */
  speakerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSpeakerRequestSchema: Schema<DeleteSpeakerRequest> = s.object<DeleteSpeakerRequest>(
  {
    domainId: s.string(),
    speakerId: s.string(),
    _keysMap: {
      domainId: "DomainId",
      speakerId: "SpeakerId",
    },
  },
  { additionalProperties: s.json() },
);
