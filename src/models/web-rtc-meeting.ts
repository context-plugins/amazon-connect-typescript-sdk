import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  meetingFeaturesConfigurationSchema,
  type MeetingFeaturesConfiguration,
} from "./meeting-features-configuration.js";
import { webRtcMediaPlacementSchema, type WebRtcMediaPlacement } from "./web-rtc-media-placement.js";

export type WebRtcMeeting = {
  mediaPlacement?: WebRtcMediaPlacement;
  meetingFeatures?: MeetingFeaturesConfiguration;
  /** The Amazon Chime SDK meeting ID. */
  meetingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webRtcMeetingSchema: Schema<WebRtcMeeting> = s.object<WebRtcMeeting>(
  {
    mediaPlacement: s.optional(s.lazy(() => webRtcMediaPlacementSchema)),
    meetingFeatures: s.optional(s.lazy(() => meetingFeaturesConfigurationSchema)),
    meetingId: s.optional(s.string()),
    _keysMap: {
      mediaPlacement: "MediaPlacement",
      meetingFeatures: "MeetingFeatures",
      meetingId: "MeetingId",
    },
  },
  { additionalProperties: s.json() },
);
