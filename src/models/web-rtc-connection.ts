import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attendeeSchema, type Attendee } from "./attendee.js";
import { webRtcMeetingSchema, type WebRtcMeeting } from "./web-rtc-meeting.js";

export type WebRtcConnection = {
  attendee?: Attendee;
  meeting?: WebRtcMeeting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webRtcConnectionSchema: Schema<WebRtcConnection> = s.object<WebRtcConnection>(
  {
    attendee: s.optional(s.lazy(() => attendeeSchema)),
    meeting: s.optional(s.lazy(() => webRtcMeetingSchema)),
    _keysMap: {
      attendee: "Attendee",
      meeting: "Meeting",
    },
  },
  { additionalProperties: s.json() },
);
