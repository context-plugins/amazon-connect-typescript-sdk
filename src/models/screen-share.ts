import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The screen sharing capability that is enabled for the participant. SEND indicates the participant
 * can share their screen.
 */
export const ScreenShare = {
  Send: "SEND",
} as const;
export type ScreenShare = (typeof ScreenShare)[keyof typeof ScreenShare] | (string & {});

export const screenShareSchema: EnumSchema<ScreenShare> = s.enumOf<ScreenShare>(ScreenShare);
