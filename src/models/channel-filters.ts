import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChannelFilters = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelFilters = (typeof ChannelFilters)[keyof typeof ChannelFilters] | (string & {});

export const channelFiltersSchema: EnumSchema<ChannelFilters> = s.enumOf<ChannelFilters>(ChannelFilters);
