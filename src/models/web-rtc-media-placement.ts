import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebRtcMediaPlacement = {
  /** The audio host URL. */
  audioHostUrl?: string;
  /** The audio fallback URL. */
  audioFallbackUrl?: string;
  /** The signaling URL. */
  signalingUrl?: string;
  /** The event ingestion URL to which you send client meeting events. */
  eventIngestionUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webRtcMediaPlacementSchema: Schema<WebRtcMediaPlacement> = s.object<WebRtcMediaPlacement>(
  {
    audioHostUrl: s.optional(s.string()),
    audioFallbackUrl: s.optional(s.string()),
    signalingUrl: s.optional(s.string()),
    eventIngestionUrl: s.optional(s.string()),
    _keysMap: {
      audioHostUrl: "AudioHostUrl",
      audioFallbackUrl: "AudioFallbackUrl",
      signalingUrl: "SignalingUrl",
      eventIngestionUrl: "EventIngestionUrl",
    },
  },
  { additionalProperties: s.json() },
);
