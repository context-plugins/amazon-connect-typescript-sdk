import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ivrRecordingTrackSchema, type IvrRecordingTrack } from "./ivr-recording-track.js";
import { voiceRecordingTrackSchema, type VoiceRecordingTrack } from "./voice-recording-track.js";

export type VoiceRecordingConfiguration = {
  /** Identifies which track is being recorded. */
  voiceRecordingTrack?: VoiceRecordingTrack;
  /**
   * Identifies which IVR track is being recorded. One and only one of the track configurations
   * should be presented in the request.
   */
  ivrRecordingTrack?: IvrRecordingTrack;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const voiceRecordingConfigurationSchema: Schema<VoiceRecordingConfiguration> =
  s.object<VoiceRecordingConfiguration>(
    {
      voiceRecordingTrack: s.optional(s.lazy(() => voiceRecordingTrackSchema)),
      ivrRecordingTrack: s.optional(s.lazy(() => ivrRecordingTrackSchema)),
      _keysMap: {
        voiceRecordingTrack: "VoiceRecordingTrack",
        ivrRecordingTrack: "IvrRecordingTrack",
      },
    },
    { additionalProperties: s.json() },
  );
