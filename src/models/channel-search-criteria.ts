import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ChannelSearchCriteria = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelSearchCriteria =
  | (typeof ChannelSearchCriteria)[keyof typeof ChannelSearchCriteria]
  | (string & {});

export const channelSearchCriteriaSchema: EnumSchema<ChannelSearchCriteria> =
  s.enumOf<ChannelSearchCriteria>(ChannelSearchCriteria);
