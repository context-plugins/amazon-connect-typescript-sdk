import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The configuration having the video and screen sharing capabilities for participants over the
 * call.
 */
export const Video = {
  Send: "SEND",
} as const;
export type Video = (typeof Video)[keyof typeof Video] | (string & {});

export const videoSchema: EnumSchema<Video> = s.enumOf<Video>(Video);
