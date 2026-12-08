import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of resource. */
export const ResourceTypeContact = {
  Contact: "CONTACT",
  ContactFlow: "CONTACT_FLOW",
  Instance: "INSTANCE",
  Participant: "PARTICIPANT",
  HierarchyLevel: "HIERARCHY_LEVEL",
  HierarchyGroup: "HIERARCHY_GROUP",
  User: "USER",
  PhoneNumber: "PHONE_NUMBER",
} as const;
export type ResourceTypeContact =
  | (typeof ResourceTypeContact)[keyof typeof ResourceTypeContact]
  | (string & {});

export const resourceTypeContactSchema: EnumSchema<ResourceTypeContact> =
  s.enumOf<ResourceTypeContact>(ResourceTypeContact);
