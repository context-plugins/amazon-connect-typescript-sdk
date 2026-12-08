import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeUserSchema, type EntityTypeUser } from "./entity-type-user.js";
import { securityProfileItemSchema, type SecurityProfileItem } from "./security-profile-item.js";

export type AssociateSecurityProfilesRequest = {
  /** List of Security Profile Object. */
  securityProfiles: SecurityProfileItem[];
  /** Only supported type is AI_AGENT. */
  entityType: EntityTypeUser;
  /** Arn of a Q in Connect AI Agent. */
  entityArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateSecurityProfilesRequestSchema: Schema<AssociateSecurityProfilesRequest> =
  s.object<AssociateSecurityProfilesRequest>(
    {
      securityProfiles: s.array(s.lazy(() => securityProfileItemSchema)),
      entityType: entityTypeUserSchema,
      entityArn: s.string(),
      _keysMap: {
        securityProfiles: "SecurityProfiles",
        entityType: "EntityType",
        entityArn: "EntityArn",
      },
    },
    { additionalProperties: s.json() },
  );
