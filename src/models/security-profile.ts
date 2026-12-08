import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  granularAccessControlConfigurationSchema,
  type GranularAccessControlConfiguration,
} from "./granular-access-control-configuration.js";
import { typeAwsmanagedSchema, type TypeAwsmanaged } from "./type-awsmanaged.js";

export type SecurityProfile = {
  /** The identifier for the security profile. */
  id?: string;
  /** The organization resource identifier for the security profile. */
  organizationResourceId?: string;
  /** The Amazon Resource Name (ARN) for the security profile. */
  arn?: string;
  /** The name for the security profile. */
  securityProfileName?: string;
  /** The description of the security profile. */
  description?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * The list of tags that a security profile uses to restrict access to resources in Connect
   * Customer.
   */
  allowedAccessControlTags?: Record<string, string>;
  /**
   * The list of resources that a security profile applies tag restrictions to in Connect Customer.
   */
  tagRestrictedResources?: string[];
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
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
  granularAccessControlConfiguration?: GranularAccessControlConfiguration;
  /** The type of the security profile: AWS_MANAGED or CUSTOMER_MANAGED. */
  type?: TypeAwsmanaged;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileSchema: Schema<SecurityProfile> = s.object<SecurityProfile>(
  {
    id: s.optional(s.string()),
    organizationResourceId: s.optional(s.string()),
    arn: s.optional(s.string()),
    securityProfileName: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    allowedAccessControlTags: s.optional(s.record(s.string(), s.string())),
    tagRestrictedResources: s.optional(s.array(s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    hierarchyRestrictedResources: s.optional(s.array(s.string())),
    allowedAccessControlHierarchyGroupId: s.optional(s.string()),
    granularAccessControlConfiguration: s.optional(s.lazy(() => granularAccessControlConfigurationSchema)),
    type: s.optional(s.lazy(() => typeAwsmanagedSchema)),
    _keysMap: {
      id: "Id",
      organizationResourceId: "OrganizationResourceId",
      arn: "Arn",
      securityProfileName: "SecurityProfileName",
      description: "Description",
      tags: "Tags",
      allowedAccessControlTags: "AllowedAccessControlTags",
      tagRestrictedResources: "TagRestrictedResources",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      hierarchyRestrictedResources: "HierarchyRestrictedResources",
      allowedAccessControlHierarchyGroupId: "AllowedAccessControlHierarchyGroupId",
      granularAccessControlConfiguration: "GranularAccessControlConfiguration",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
