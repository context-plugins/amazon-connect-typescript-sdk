import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Identifies which track is being recorded. */
export const VoiceRecordingTrack = {
  FromAgent: "FROM_AGENT",
  ToAgent: "TO_AGENT",
  All: "ALL",
} as const;
export type VoiceRecordingTrack =
  | (typeof VoiceRecordingTrack)[keyof typeof VoiceRecordingTrack]
  | (string & {});

export const voiceRecordingTrackSchema: EnumSchema<VoiceRecordingTrack> =
  s.enumOf<VoiceRecordingTrack>(VoiceRecordingTrack);
