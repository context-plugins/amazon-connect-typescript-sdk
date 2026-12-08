import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Information about the media stream used during the conversation. */
export const MediaStreamType = {
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type MediaStreamType = (typeof MediaStreamType)[keyof typeof MediaStreamType] | (string & {});

export const mediaStreamTypeSchema: EnumSchema<MediaStreamType> = s.enumOf<MediaStreamType>(MediaStreamType);
