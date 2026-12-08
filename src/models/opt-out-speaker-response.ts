import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { speakerSchema, type Speaker } from "./speaker.js";

export type OptOutSpeakerResponse = {
  speaker?: Speaker;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const optOutSpeakerResponseSchema: Schema<OptOutSpeakerResponse> = s.object<OptOutSpeakerResponse>(
  {
    speaker: s.optional(s.lazy(() => speakerSchema)),
    _keysMap: {
      speaker: "Speaker",
    },
  },
  { additionalProperties: s.json() },
);
