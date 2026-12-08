import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFilterSchema, type ContactFilter } from "./contact-filter.js";

export type UserDataFilters = {
  /** A list of up to 100 queues or ARNs. */
  queues?: string[];
  contactFilter?: ContactFilter;
  /** A list of up to 100 routing profile IDs or ARNs. */
  routingProfiles?: string[];
  /** A list of up to 100 agent IDs or ARNs. */
  agents?: string[];
  /** A UserHierarchyGroup ID or ARN. */
  userHierarchyGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDataFiltersSchema: Schema<UserDataFilters> = s.object<UserDataFilters>(
  {
    queues: s.optional(s.array(s.string())),
    contactFilter: s.optional(s.lazy(() => contactFilterSchema)),
    routingProfiles: s.optional(s.array(s.string())),
    agents: s.optional(s.array(s.string())),
    userHierarchyGroups: s.optional(s.array(s.string())),
    _keysMap: {
      queues: "Queues",
      contactFilter: "ContactFilter",
      routingProfiles: "RoutingProfiles",
      agents: "Agents",
      userHierarchyGroups: "UserHierarchyGroups",
    },
  },
  { additionalProperties: s.json() },
);
