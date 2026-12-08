import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSpeakerRequest = {
  /** The identifier of the domain that contains the speaker. */
  domainId: string;
  /** The identifier of the speaker you are describing. */
  speakerId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpeakerRequestSchema: Schema<DescribeSpeakerRequest> = s.object<DescribeSpeakerRequest>(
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
