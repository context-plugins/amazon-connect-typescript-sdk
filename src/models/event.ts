import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the profile joined or left the segment. The following are valid values: JOINED: The
 * profile joined the segment. LEFT: The profile left the segment.
 */
export const Event = {
  Joined: "JOINED",
  Left: "LEFT",
} as const;
export type Event = (typeof Event)[keyof typeof Event] | (string & {});

export const eventSchema: EnumSchema<Event> = s.enumOf<Event>(Event);
