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

export type UsersRequest = {
  /**
   * The user name for the account. For instances not using SAML for identity management, the user
   * name can include up to 20 characters. If you are using SAML for identity management, the user
   * name can include up to 64 characters from [a-zA-Z0-9_-.\@]+. Username can include \@ only if
   * used in an email format. For example: Correct: testuser Correct: testuser@example.com
   * Incorrect: testuser@example
   */
  username: string;
  /**
   * The password for the user account. A password is required if you are using Connect Customer for
   * identity management. Otherwise, it is an error to include a password.
   */
  password?: string;
  identityInfo?: UserIdentityInfo;
  phoneConfig?: UserPhoneConfig;
  /**
   * The identifier of the user account in the directory used for identity management. If Connect
   * Customer cannot access the directory, you can specify this identifier to authenticate users. If
   * you include the identifier, we assume that Connect Customer cannot access the directory.
   * Otherwise, the identity information is used to authenticate users from your directory. This
   * parameter is required if you are using an existing directory for identity management in Connect
   * Customer when Connect Customer cannot access your directory to authenticate users. If you are
   * using SAML for identity management and i
   */
  directoryUserId?: string;
  /** The identifier of the security profile for the user. */
  securityProfileIds: string[];
  /** The identifier of the routing profile for the user. */
  routingProfileId: string;
  /** The identifier of the hierarchy group for the user. */
  hierarchyGroupId?: string;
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
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersRequestSchema: Schema<UsersRequest> = s.object<UsersRequest>(
  {
    username: s.string(),
    password: s.optional(s.string()),
    identityInfo: s.optional(s.lazy(() => userIdentityInfoSchema)),
    phoneConfig: s.optional(s.lazy(() => userPhoneConfigSchema)),
    directoryUserId: s.optional(s.string()),
    securityProfileIds: s.array(s.string()),
    routingProfileId: s.string(),
    hierarchyGroupId: s.optional(s.string()),
    autoAcceptConfigs: s.optional(s.array(s.lazy(() => autoAcceptConfigSchema))),
    afterContactWorkConfigs: s.optional(s.array(s.lazy(() => afterContactWorkConfigPerChannelSchema))),
    phoneNumberConfigs: s.optional(
      s.array(s.lazy(() => phoneNumberConfigAmazonConnectServiceUsersApiSchema)),
    ),
    persistentConnectionConfigs: s.optional(s.array(s.lazy(() => persistentConnectionConfigSchema))),
    voiceEnhancementConfigs: s.optional(s.array(s.lazy(() => voiceEnhancementConfigSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      username: "Username",
      password: "Password",
      identityInfo: "IdentityInfo",
      phoneConfig: "PhoneConfig",
      directoryUserId: "DirectoryUserId",
      securityProfileIds: "SecurityProfileIds",
      routingProfileId: "RoutingProfileId",
      hierarchyGroupId: "HierarchyGroupId",
      autoAcceptConfigs: "AutoAcceptConfigs",
      afterContactWorkConfigs: "AfterContactWorkConfigs",
      phoneNumberConfigs: "PhoneNumberConfigs",
      persistentConnectionConfigs: "PersistentConnectionConfigs",
      voiceEnhancementConfigs: "VoiceEnhancementConfigs",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
