import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mediaPlacementSchema, type MediaPlacement } from "./media-placement.js";
import {
  meetingFeaturesConfigurationSchema,
  type MeetingFeaturesConfiguration,
} from "./meeting-features-configuration.js";

export type Meeting = {
  /** The Amazon Web Services Region in which you create the meeting. */
  mediaRegion?: string;
  mediaPlacement?: MediaPlacement;
  meetingFeatures?: MeetingFeaturesConfiguration;
  /** The Amazon Chime SDK meeting ID. */
  meetingId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meetingSchema: Schema<Meeting> = s.object<Meeting>(
  {
    mediaRegion: s.optional(s.string()),
    mediaPlacement: s.optional(s.lazy(() => mediaPlacementSchema)),
    meetingFeatures: s.optional(s.lazy(() => meetingFeaturesConfigurationSchema)),
    meetingId: s.optional(s.string()),
    _keysMap: {
      mediaRegion: "MediaRegion",
      mediaPlacement: "MediaPlacement",
      meetingFeatures: "MeetingFeatures",
      meetingId: "MeetingId",
    },
  },
  { additionalProperties: s.json() },
);
