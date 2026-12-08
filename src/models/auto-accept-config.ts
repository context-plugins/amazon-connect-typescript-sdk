import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { channelAutoAcceptConfigSchema, type ChannelAutoAcceptConfig } from "./channel-auto-accept-config.js";

export type AutoAcceptConfig = {
  /** The channel for this auto-accept configuration. Valid values: VOICE, CHAT, TASK, EMAIL. */
  channel: ChannelAutoAcceptConfig;
  /**
   * Indicates whether auto-accept is enabled for this channel. When enabled, available agents are
   * automatically connected to contacts from this channel.
   */
  autoAccept: boolean;
  /**
   * Indicates whether auto-accept is enabled for agent-first callbacks. This setting only applies
   * to the VOICE channel.
   */
  agentFirstCallbackAutoAccept?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoAcceptConfigSchema: Schema<AutoAcceptConfig> = s.object<AutoAcceptConfig>(
  {
    channel: channelAutoAcceptConfigSchema,
    autoAccept: s.boolean(),
    agentFirstCallbackAutoAccept: s.optional(s.boolean()),
    _keysMap: {
      channel: "Channel",
      autoAccept: "AutoAccept",
      agentFirstCallbackAutoAccept: "AgentFirstCallbackAutoAccept",
    },
  },
  { additionalProperties: s.json() },
);
