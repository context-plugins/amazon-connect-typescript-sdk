import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthScope = {
  /**
   * The list of security profile identifiers to scope the session to. Maximum of 10 security
   * profiles.
   */
  securityProfileIds?: string[];
  /** The type of entity to scope the session to. @default "CUSTOMER_PROFILE" */
  entityType?: "CUSTOMER_PROFILE";
  /** The identifier of the entity to scope the session to. */
  entityId?: string;
  /** The name of the Customer Profiles domain to scope the session to. */
  domainName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authScopeSchema: Schema<AuthScope> = s.object<AuthScope>(
  {
    securityProfileIds: s.optional(s.array(s.string())),
    entityType: s.defaulted(s.literal("CUSTOMER_PROFILE"), "CUSTOMER_PROFILE"),
    entityId: s.optional(s.string()),
    domainName: s.optional(s.string()),
    _keysMap: {
      securityProfileIds: "SecurityProfileIds",
      entityType: "EntityType",
      entityId: "EntityId",
      domainName: "DomainName",
    },
  },
  { additionalProperties: s.json() },
);
