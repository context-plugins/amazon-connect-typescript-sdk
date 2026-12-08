import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attendeeSchema, type Attendee } from "./attendee.js";
import { meetingSchema, type Meeting } from "./meeting.js";

export type ConnectionData = {
  attendee?: Attendee;
  meeting?: Meeting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionDataSchema: Schema<ConnectionData> = s.object<ConnectionData>(
  {
    attendee: s.optional(s.lazy(() => attendeeSchema)),
    meeting: s.optional(s.lazy(() => meetingSchema)),
    _keysMap: {
      attendee: "Attendee",
      meeting: "Meeting",
    },
  },
  { additionalProperties: s.json() },
);
