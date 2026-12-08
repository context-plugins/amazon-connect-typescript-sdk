import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentContactReferenceSchema, type AgentContactReference } from "./agent-contact-reference.js";
import { agentStatusReferenceSchema, type AgentStatusReference } from "./agent-status-reference.js";
import { hierarchyPathReferenceSchema, type HierarchyPathReference } from "./hierarchy-path-reference.js";
import { routingProfileReferenceSchema, type RoutingProfileReference } from "./routing-profile-reference.js";
import { userReferenceSchema, type UserReference } from "./user-reference.js";

export type UserData = {
  user?: UserReference;
  routingProfile?: RoutingProfileReference;
  hierarchyPath?: HierarchyPathReference;
  status?: AgentStatusReference;
  /**
   * A map of available slots by channel. The key is a channel name. The value is an integer: the
   * available number of slots.
   */
  availableSlotsByChannel?: Record<string, number>;
  /**
   * A map of maximum slots by channel. The key is a channel name. The value is an integer: the
   * maximum number of slots. This is calculated from MediaConcurrency of the RoutingProfile
   * assigned to the agent.
   */
  maxSlotsByChannel?: Record<string, number>;
  /**
   * A map of active slots by channel. The key is a channel name. The value is an integer: the
   * number of active slots.
   */
  activeSlotsByChannel?: Record<string, number>;
  /** A list of contact reference information. */
  contacts?: AgentContactReference[];
  /** The Next status of the agent. */
  nextStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userDataSchema: Schema<UserData> = s.object<UserData>(
  {
    user: s.optional(s.lazy(() => userReferenceSchema)),
    routingProfile: s.optional(s.lazy(() => routingProfileReferenceSchema)),
    hierarchyPath: s.optional(s.lazy(() => hierarchyPathReferenceSchema)),
    status: s.optional(s.lazy(() => agentStatusReferenceSchema)),
    availableSlotsByChannel: s.optional(s.record(s.string(), s.int())),
    maxSlotsByChannel: s.optional(s.record(s.string(), s.int())),
    activeSlotsByChannel: s.optional(s.record(s.string(), s.int())),
    contacts: s.optional(s.array(s.lazy(() => agentContactReferenceSchema))),
    nextStatus: s.optional(s.string()),
    _keysMap: {
      user: "User",
      routingProfile: "RoutingProfile",
      hierarchyPath: "HierarchyPath",
      status: "Status",
      availableSlotsByChannel: "AvailableSlotsByChannel",
      maxSlotsByChannel: "MaxSlotsByChannel",
      activeSlotsByChannel: "ActiveSlotsByChannel",
      contacts: "Contacts",
      nextStatus: "NextStatus",
    },
  },
  { additionalProperties: s.json() },
);
