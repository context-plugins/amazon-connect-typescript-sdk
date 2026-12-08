import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies which IVR track is being recorded. One and only one of the track configurations should
 * be presented in the request.
 */
export const IvrRecordingTrack = {
  All: "ALL",
} as const;
export type IvrRecordingTrack = (typeof IvrRecordingTrack)[keyof typeof IvrRecordingTrack] | (string & {});

export const ivrRecordingTrackSchema: EnumSchema<IvrRecordingTrack> =
  s.enumOf<IvrRecordingTrack>(IvrRecordingTrack);
