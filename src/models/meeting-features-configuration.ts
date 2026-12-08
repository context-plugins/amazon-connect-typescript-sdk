import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioFeaturesSchema, type AudioFeatures } from "./audio-features.js";

export type MeetingFeaturesConfiguration = {
  audio?: AudioFeatures;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meetingFeaturesConfigurationSchema: Schema<MeetingFeaturesConfiguration> =
  s.object<MeetingFeaturesConfiguration>(
    {
      audio: s.optional(s.lazy(() => audioFeaturesSchema)),
      _keysMap: {
        audio: "Audio",
      },
    },
    { additionalProperties: s.json() },
  );
