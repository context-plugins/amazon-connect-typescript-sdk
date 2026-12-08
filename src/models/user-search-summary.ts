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
import { userIdentityInfoLiteSchema, type UserIdentityInfoLite } from "./user-identity-info-lite.js";
import { userPhoneConfigSchema, type UserPhoneConfig } from "./user-phone-config.js";
import { voiceEnhancementConfigSchema, type VoiceEnhancementConfig } from "./voice-enhancement-config.js";

export type UserSearchSummary = {
  /** The Amazon Resource Name (ARN) of the user. */
  arn?: string;
  /** The directory identifier of the user. */
  directoryUserId?: string;
  /** The identifier of the user's hierarchy group. */
  hierarchyGroupId?: string;
  /** The identifier of the user's summary. */
  id?: string;
  identityInfo?: UserIdentityInfoLite;
  phoneConfig?: UserPhoneConfig;
  /** The identifier of the user's routing profile. */
  routingProfileId?: string;
  /** The identifiers of the user's security profiles. */
  securityProfileIds?: string[];
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The name of the user. */
  username?: string;
  /** The list of auto-accept configuration settings for each channel. */
  autoAcceptConfigs?: AutoAcceptConfig[];
  /** The list of after contact work (ACW) timeout configuration settings for each channel. */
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

export const userSearchSummarySchema: Schema<UserSearchSummary> = s.object<UserSearchSummary>(
  {
    arn: s.optional(s.string()),
    directoryUserId: s.optional(s.string()),
    hierarchyGroupId: s.optional(s.string()),
    id: s.optional(s.string()),
    identityInfo: s.optional(s.lazy(() => userIdentityInfoLiteSchema)),
    phoneConfig: s.optional(s.lazy(() => userPhoneConfigSchema)),
    routingProfileId: s.optional(s.string()),
    securityProfileIds: s.optional(s.array(s.string())),
    tags: s.optional(s.record(s.string(), s.string())),
    username: s.optional(s.string()),
    autoAcceptConfigs: s.optional(s.array(s.lazy(() => autoAcceptConfigSchema))),
    afterContactWorkConfigs: s.optional(s.array(s.lazy(() => afterContactWorkConfigPerChannelSchema))),
    phoneNumberConfigs: s.optional(s.array(s.lazy(() => phoneNumberConfigSchema))),
    persistentConnectionConfigs: s.optional(s.array(s.lazy(() => persistentConnectionConfigSchema))),
    voiceEnhancementConfigs: s.optional(s.array(s.lazy(() => voiceEnhancementConfigSchema))),
    _keysMap: {
      arn: "Arn",
      directoryUserId: "DirectoryUserId",
      hierarchyGroupId: "HierarchyGroupId",
      id: "Id",
      identityInfo: "IdentityInfo",
      phoneConfig: "PhoneConfig",
      routingProfileId: "RoutingProfileId",
      securityProfileIds: "SecurityProfileIds",
      tags: "Tags",
      username: "Username",
      autoAcceptConfigs: "AutoAcceptConfigs",
      afterContactWorkConfigs: "AfterContactWorkConfigs",
      phoneNumberConfigs: "PhoneNumberConfigs",
      persistentConnectionConfigs: "PersistentConnectionConfigs",
      voiceEnhancementConfigs: "VoiceEnhancementConfigs",
    },
  },
  { additionalProperties: s.json() },
);
