import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of Connect Customer resource. */
export const ResourceTypeAmazonConnectServiceParticipantApi = {
  Contact: "CONTACT",
  ContactFlow: "CONTACT_FLOW",
  Instance: "INSTANCE",
  Participant: "PARTICIPANT",
  HierarchyLevel: "HIERARCHY_LEVEL",
  HierarchyGroup: "HIERARCHY_GROUP",
  User: "USER",
  PhoneNumber: "PHONE_NUMBER",
} as const;
export type ResourceTypeAmazonConnectServiceParticipantApi =
  | (typeof ResourceTypeAmazonConnectServiceParticipantApi)[keyof typeof ResourceTypeAmazonConnectServiceParticipantApi]
  | (string & {});

export const resourceTypeAmazonConnectServiceParticipantApiSchema: EnumSchema<ResourceTypeAmazonConnectServiceParticipantApi> =
  s.enumOf<ResourceTypeAmazonConnectServiceParticipantApi>(ResourceTypeAmazonConnectServiceParticipantApi);
