import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource. */
export const ResourceTypeAmazonConnectServiceMetricsApi = {
  Contact: "CONTACT",
  ContactFlow: "CONTACT_FLOW",
  Instance: "INSTANCE",
  Participant: "PARTICIPANT",
  HierarchyLevel: "HIERARCHY_LEVEL",
  HierarchyGroup: "HIERARCHY_GROUP",
  User: "USER",
  PhoneNumber: "PHONE_NUMBER",
} as const;
export type ResourceTypeAmazonConnectServiceMetricsApi =
  | (typeof ResourceTypeAmazonConnectServiceMetricsApi)[keyof typeof ResourceTypeAmazonConnectServiceMetricsApi]
  | (string & {});

export const resourceTypeAmazonConnectServiceMetricsApiSchema: EnumSchema<ResourceTypeAmazonConnectServiceMetricsApi> =
  s.enumOf<ResourceTypeAmazonConnectServiceMetricsApi>(ResourceTypeAmazonConnectServiceMetricsApi);
