import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationProfilesRequest = {
  /** The name for the authentication profile. */
  name?: string;
  /** The description for the authentication profile. */
  description?: string;
  /**
   * A list of IP address range strings that are allowed to access the instance. For more
   * information on how to configure IP addresses, seeConfigure session timeouts in the Connect
   * Customer Administrator Guide.
   */
  allowedIps?: string[];
  /**
   * A list of IP address range strings that are blocked from accessing the instance. For more
   * information on how to configure IP addresses, For more information on how to configure IP
   * addresses, see Configure IP-based access control in the Connect Customer Administrator Guide.
   */
  blockedIps?: string[];
  /**
   * The short lived session duration configuration for users logged in to Connect Customer, in
   * minutes. This value determines the maximum possible time before an agent is authenticated. For
   * more information, For more information on how to configure IP addresses, see Configure session
   * timeouts in the Connect Customer Administrator Guide.
   */
  periodicSessionDuration?: number;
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

export const authenticationProfilesRequestSchema: Schema<AuthenticationProfilesRequest> =
  s.object<AuthenticationProfilesRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      allowedIps: s.optional(s.array(s.string())),
      blockedIps: s.optional(s.array(s.string())),
      periodicSessionDuration: s.optional(s.int()),
      sessionInactivityDuration: s.optional(s.int()),
      sessionInactivityHandlingEnabled: s.optional(s.boolean()),
      _keysMap: {
        name: "Name",
        description: "Description",
        allowedIps: "AllowedIps",
        blockedIps: "BlockedIps",
        periodicSessionDuration: "PeriodicSessionDuration",
        sessionInactivityDuration: "SessionInactivityDuration",
        sessionInactivityHandlingEnabled: "SessionInactivityHandlingEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
