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
import {
  phoneNumberConfigAmazonConnectServiceUsersApiSchema,
  type PhoneNumberConfigAmazonConnectServiceUsersApi,
} from "./phone-number-config-amazon-connect-service-users-api.js";
import { userIdentityInfoSchema, type UserIdentityInfo } from "./user-identity-info.js";
import { userPhoneConfigSchema, type UserPhoneConfig } from "./user-phone-config.js";
import { voiceEnhancementConfigSchema, type VoiceEnhancementConfig } from "./voice-enhancement-config.js";

export type User = {
  /** The identifier of the user account. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the user account. */
  arn?: string;
  /** The user name assigned to the user account. */
  username?: string;
  identityInfo?: UserIdentityInfo;
  phoneConfig?: UserPhoneConfig;
  /** The identifier of the user account in the directory used for identity management. */
  directoryUserId?: string;
  /** The identifiers of the security profiles for the user. */
  securityProfileIds?: string[];
  /** The identifier of the routing profile for the user. */
  routingProfileId?: string;
  /** The identifier of the hierarchy group for the user. */
  hierarchyGroupId?: string;
  /** The tags. */
  tags?: Record<string, string>;
  /** The list of auto-accept configuration settings for each channel. */
  autoAcceptConfigs?: AutoAcceptConfig[];
  /** The list of after contact work (ACW) timeout configuration settings for each channel. */
  afterContactWorkConfigs?: AfterContactWorkConfigPerChannel[];
  /** The list of phone number configuration settings for each channel. */
  phoneNumberConfigs?: PhoneNumberConfigAmazonConnectServiceUsersApi[];
  /** The list of persistent connection configuration settings for each channel. */
  persistentConnectionConfigs?: PersistentConnectionConfig[];
  /** The list of voice enhancement configuration settings for each channel. */
  voiceEnhancementConfigs?: VoiceEnhancementConfig[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSchema: Schema<User> = s.object<User>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    username: s.optional(s.string()),
    identityInfo: s.optional(s.lazy(() => userIdentityInfoSchema)),
    phoneConfig: s.optional(s.lazy(() => userPhoneConfigSchema)),
    directoryUserId: s.optional(s.string()),
    securityProfileIds: s.optional(s.array(s.string())),
    routingProfileId: s.optional(s.string()),
    hierarchyGroupId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    autoAcceptConfigs: s.optional(s.array(s.lazy(() => autoAcceptConfigSchema))),
    afterContactWorkConfigs: s.optional(s.array(s.lazy(() => afterContactWorkConfigPerChannelSchema))),
    phoneNumberConfigs: s.optional(
      s.array(s.lazy(() => phoneNumberConfigAmazonConnectServiceUsersApiSchema)),
    ),
    persistentConnectionConfigs: s.optional(s.array(s.lazy(() => persistentConnectionConfigSchema))),
    voiceEnhancementConfigs: s.optional(s.array(s.lazy(() => voiceEnhancementConfigSchema))),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      username: "Username",
      identityInfo: "IdentityInfo",
      phoneConfig: "PhoneConfig",
      directoryUserId: "DirectoryUserId",
      securityProfileIds: "SecurityProfileIds",
      routingProfileId: "RoutingProfileId",
      hierarchyGroupId: "HierarchyGroupId",
      tags: "Tags",
      autoAcceptConfigs: "AutoAcceptConfigs",
      afterContactWorkConfigs: "AfterContactWorkConfigs",
      phoneNumberConfigs: "PhoneNumberConfigs",
      persistentConnectionConfigs: "PersistentConnectionConfigs",
      voiceEnhancementConfigs: "VoiceEnhancementConfigs",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
