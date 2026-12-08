import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Attendee = {
  /** The Amazon Chime SDK attendee ID. */
  attendeeId?: string;
  /** The join token used by the Amazon Chime SDK attendee. */
  joinToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attendeeSchema: Schema<Attendee> = s.object<Attendee>(
  {
    attendeeId: s.optional(s.string()),
    joinToken: s.optional(s.string()),
    _keysMap: {
      attendeeId: "AttendeeId",
      joinToken: "JoinToken",
    },
  },
  { additionalProperties: s.json() },
);
