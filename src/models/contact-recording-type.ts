import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of recording being operated on. */
export const ContactRecordingType = {
  Agent: "AGENT",
  Ivr: "IVR",
  Screen: "SCREEN",
} as const;
export type ContactRecordingType =
  | (typeof ContactRecordingType)[keyof typeof ContactRecordingType]
  | (string & {});

export const contactRecordingTypeSchema: EnumSchema<ContactRecordingType> =
  s.enumOf<ContactRecordingType>(ContactRecordingType);
