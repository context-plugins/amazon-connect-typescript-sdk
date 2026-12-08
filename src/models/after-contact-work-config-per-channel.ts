import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { afterContactWorkConfigSchema, type AfterContactWorkConfig } from "./after-contact-work-config.js";
import { channelSchema, type Channel } from "./channel.js";

export type AfterContactWorkConfigPerChannel = {
  /** The channel for this ACW timeout configuration. Valid values: VOICE, CHAT, TASK, EMAIL. */
  channel: Channel;
  afterContactWorkConfig: AfterContactWorkConfig;
  agentFirstCallbackAfterContactWorkConfig?: AfterContactWorkConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const afterContactWorkConfigPerChannelSchema: Schema<AfterContactWorkConfigPerChannel> =
  s.object<AfterContactWorkConfigPerChannel>(
    {
      channel: channelSchema,
      afterContactWorkConfig: afterContactWorkConfigSchema,
      agentFirstCallbackAfterContactWorkConfig: s.optional(s.lazy(() => afterContactWorkConfigSchema)),
      _keysMap: {
        channel: "Channel",
        afterContactWorkConfig: "AfterContactWorkConfig",
        agentFirstCallbackAfterContactWorkConfig: "AgentFirstCallbackAfterContactWorkConfig",
      },
    },
    { additionalProperties: s.json() },
  );
