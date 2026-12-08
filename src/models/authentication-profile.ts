import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationProfile = {
  /** A unique identifier for the authentication profile. */
  id?: string;
  /** The Amazon Resource Name (ARN) for the authentication profile. */
  arn?: string;
  /** The name for the authentication profile. */
  name?: string;
  /** The description for the authentication profile. */
  description?: string;
  /**
   * A list of IP address range strings that are allowed to access the Connect Customer instance.
   * For more information about how to configure IP addresses, see Configure IP address based access
   * control in the Connect Customer Administrator Guide.
   */
  allowedIps?: string[];
  /**
   * A list of IP address range strings that are blocked from accessing the Connect Customer
   * instance. For more information about how to configure IP addresses, see Configure IP address
   * based access control in the Connect Customer Administrator Guide.
   */
  blockedIps?: string[];
  /**
   * Shows whether the authentication profile is the default authentication profile for the Connect
   * Customer instance. The default authentication profile applies to all agents in an Connect
   * Customer instance, unless overridden by another authentication profile.
   */
  isDefault?: boolean;
  /** The timestamp when the authentication profile was created. */
  createdTime?: Date;
  /** The timestamp when the authentication profile was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where the authentication profile was last modified. */
  lastModifiedRegion?: string;
  /**
   * The short lived session duration configuration for users logged in to Connect Customer, in
   * minutes. This value determines the maximum possible time before an agent is authenticated. For
   * more information, see Configure the session duration in the Connect Customer Administrator
   * Guide.
   */
  periodicSessionDuration?: number;
  /**
   * The long lived session duration for users logged in to Connect Customer, in minutes. After this
   * time period, users must log in again. For more information, see Configure the session duration
   * in the Connect Customer Administrator Guide.
   */
  maxSessionDuration?: number;
  /**
   * The period, in minutes, before an agent is automatically signed out of the contact center when
   * they go inactive.
   */
  sessionInactivityDuration?: number;
  /** Determines if automatic logout on user inactivity is enabled. */
  sessionInactivityHandlingEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationProfileSchema: Schema<AuthenticationProfile> = s.object<AuthenticationProfile>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    allowedIps: s.optional(s.array(s.string())),
    blockedIps: s.optional(s.array(s.string())),
    isDefault: s.optional(s.boolean()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    periodicSessionDuration: s.optional(s.int()),
    maxSessionDuration: s.optional(s.int()),
    sessionInactivityDuration: s.optional(s.int()),
    sessionInactivityHandlingEnabled: s.optional(s.boolean()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      description: "Description",
      allowedIps: "AllowedIps",
      blockedIps: "BlockedIps",
      isDefault: "IsDefault",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      periodicSessionDuration: "PeriodicSessionDuration",
      maxSessionDuration: "MaxSessionDuration",
      sessionInactivityDuration: "SessionInactivityDuration",
      sessionInactivityHandlingEnabled: "SessionInactivityHandlingEnabled",
    },
  },
  { additionalProperties: s.json() },
);
