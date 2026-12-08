import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { screenShareSchema, type ScreenShare } from "./screen-share.js";
import { videoSchema, type Video } from "./video.js";

export type ParticipantCapabilities = {
  /**
   * The configuration having the video and screen sharing capabilities for participants over the
   * call.
   */
  video?: Video;
  /**
   * The screen sharing capability that is enabled for the participant. SEND indicates the
   * participant can share their screen.
   */
  screenShare?: ScreenShare;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantCapabilitiesSchema: Schema<ParticipantCapabilities> =
  s.object<ParticipantCapabilities>(
    {
      video: s.optional(s.lazy(() => videoSchema)),
      screenShare: s.optional(s.lazy(() => screenShareSchema)),
      _keysMap: {
        video: "Video",
        screenShare: "ScreenShare",
      },
    },
    { additionalProperties: s.json() },
  );
