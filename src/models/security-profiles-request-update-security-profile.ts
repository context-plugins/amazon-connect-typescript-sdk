import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aiAgentSchema, type AiAgent } from "./ai-agent.js";
import { applicationSchema, type Application } from "./application.js";
import { flowModuleSchema, type FlowModule } from "./flow-module.js";
import {
  granularAccessControlConfigurationSchema,
  type GranularAccessControlConfiguration,
} from "./granular-access-control-configuration.js";

export type SecurityProfilesRequestUpdateSecurityProfile = {
  /** The description of the security profile. */
  description?: string;
  /**
   * The permissions granted to a security profile. For a list of valid permissions, see List of
   * security profile permissions.
   */
  permissions?: string[];
  /**
   * The list of tags that a security profile uses to restrict access to resources in Connect
   * Customer.
   */
  allowedAccessControlTags?: Record<string, string>;
  /**
   * The list of resources that a security profile applies tag restrictions to in Connect Customer.
   */
  tagRestrictedResources?: string[];
  /** A list of the third-party application's metadata. */
  applications?: Application[];
  /**
   * The list of resources that a security profile applies hierarchy restrictions to in Connect
   * Customer. Following are acceptable ResourceNames: User.
   */
  hierarchyRestrictedResources?: string[];
  /**
   * The identifier of the hierarchy group that a security profile uses to restrict access to
   * resources in Connect Customer.
   */
  allowedAccessControlHierarchyGroupId?: string;
  /** A list of Flow Modules an AI Agent can invoke as a tool */
  allowedFlowModules?: FlowModule[];
  /** A list of AI agents that the security profile will give access to. */
  allowedAiAgents?: AiAgent[];
  granularAccessControlConfiguration?: GranularAccessControlConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfilesRequestUpdateSecurityProfileSchema: Schema<SecurityProfilesRequestUpdateSecurityProfile> =
  s.object<SecurityProfilesRequestUpdateSecurityProfile>(
    {
      description: s.optional(s.string()),
      permissions: s.optional(s.array(s.string())),
      allowedAccessControlTags: s.optional(s.record(s.string(), s.string())),
      tagRestrictedResources: s.optional(s.array(s.string())),
      applications: s.optional(s.array(s.lazy(() => applicationSchema))),
      hierarchyRestrictedResources: s.optional(s.array(s.string())),
      allowedAccessControlHierarchyGroupId: s.optional(s.string()),
      allowedFlowModules: s.optional(s.array(s.lazy(() => flowModuleSchema))),
      allowedAiAgents: s.optional(s.array(s.lazy(() => aiAgentSchema))),
      granularAccessControlConfiguration: s.optional(s.lazy(() => granularAccessControlConfigurationSchema)),
      _keysMap: {
        description: "Description",
        permissions: "Permissions",
        allowedAccessControlTags: "AllowedAccessControlTags",
        tagRestrictedResources: "TagRestrictedResources",
        applications: "Applications",
        hierarchyRestrictedResources: "HierarchyRestrictedResources",
        allowedAccessControlHierarchyGroupId: "AllowedAccessControlHierarchyGroupId",
        allowedFlowModules: "AllowedFlowModules",
        allowedAiAgents: "AllowedAIAgents",
        granularAccessControlConfiguration: "GranularAccessControlConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
