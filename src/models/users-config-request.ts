import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  afterContactWorkConfigPerChannelSchema,
  type AfterContactWorkConfigPerChannel,
} from "./after-contact-work-config-per-channel.js";
import { autoAcceptConfigSchema, type AutoAcceptConfig } from "./auto-accept-config.js";
import {
  persistentConnectionConfigSchema,
  type PersistentConnectionConfig,
} from "./persistent-connection-config.js";
import { phoneNumberConfigSchema, type PhoneNumberConfig } from "./phone-number-config.js";
import { voiceEnhancementConfigSchema, type VoiceEnhancementConfig } from "./voice-enhancement-config.js";

export type UsersConfigRequest = {
  /**
   * The list of auto-accept configuration settings for each channel. When auto-accept is enabled
   * for a channel, available agents are automatically connected to contacts from that channel
   * without needing to manually accept. Auto-accept connects agents to contacts in less than one
   * second.
   */
  autoAcceptConfigs?: AutoAcceptConfig[];
  /**
   * The list of after contact work (ACW) timeout configuration settings for each channel. ACW
   * timeout specifies how many seconds agents have for after contact work, such as entering notes
   * about the contact. The minimum setting is 1 second, and the maximum is 2,000,000 seconds (24
   * days). Enter 0 for an indefinite amount of time, meaning agents must manually choose to end
   * ACW.
   */
  afterContactWorkConfigs?: AfterContactWorkConfigPerChannel[];
  /** The list of phone number configuration settings for each channel. */
  phoneNumberConfigs?: PhoneNumberConfig[];
  /** The list of persistent connection configuration settings for each channel. */
  persistentConnectionConfigs?: PersistentConnectionConfig[];
  /** The list of voice enhancement configuration settings for each channel. */
  voiceEnhancementConfigs?: VoiceEnhancementConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersConfigRequestSchema: Schema<UsersConfigRequest> = s.object<UsersConfigRequest>(
  {
    autoAcceptConfigs: s.optional(s.array(s.lazy(() => autoAcceptConfigSchema))),
    afterContactWorkConfigs: s.optional(s.array(s.lazy(() => afterContactWorkConfigPerChannelSchema))),
    phoneNumberConfigs: s.optional(s.array(s.lazy(() => phoneNumberConfigSchema))),
    persistentConnectionConfigs: s.optional(s.array(s.lazy(() => persistentConnectionConfigSchema))),
    voiceEnhancementConfigs: s.optional(s.array(s.lazy(() => voiceEnhancementConfigSchema))),
    _keysMap: {
      autoAcceptConfigs: "AutoAcceptConfigs",
      afterContactWorkConfigs: "AfterContactWorkConfigs",
      phoneNumberConfigs: "PhoneNumberConfigs",
      persistentConnectionConfigs: "PersistentConnectionConfigs",
      voiceEnhancementConfigs: "VoiceEnhancementConfigs",
    },
  },
  { additionalProperties: s.json() },
);
