import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The channel used for grouping and filters. */
export const ChannelDimensions = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelDimensions = (typeof ChannelDimensions)[keyof typeof ChannelDimensions] | (string & {});

export const channelDimensionsSchema: EnumSchema<ChannelDimensions> =
  s.enumOf<ChannelDimensions>(ChannelDimensions);
