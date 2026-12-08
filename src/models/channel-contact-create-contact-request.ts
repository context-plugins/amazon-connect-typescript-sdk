import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The channel for the contact. The CHAT channel is not supported. The following information is
 * incorrect. We're working to correct it.
 */
export const ChannelContactCreateContactRequest = {
  Voice: "VOICE",
  Chat: "CHAT",
  Task: "TASK",
  Email: "EMAIL",
} as const;
export type ChannelContactCreateContactRequest =
  | (typeof ChannelContactCreateContactRequest)[keyof typeof ChannelContactCreateContactRequest]
  | (string & {});

export const channelContactCreateContactRequestSchema: EnumSchema<ChannelContactCreateContactRequest> =
  s.enumOf<ChannelContactCreateContactRequest>(ChannelContactCreateContactRequest);
