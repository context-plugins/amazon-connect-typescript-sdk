import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";

export type CreateAuthCodeResponse = {
  /** The authorization code to use for establishing a session. */
  authCode?: string;
  /** The identifier of the session created with the authorization code. */
  sessionId?: string;
  /** The type of entity associated with the authorization code. */
  entityType?: EntityType;
  /** The identifier of the entity associated with the authorization code. */
  entityId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAuthCodeResponseSchema: Schema<CreateAuthCodeResponse> = s.object<CreateAuthCodeResponse>(
  {
    authCode: s.optional(s.string()),
    sessionId: s.optional(s.string()),
    entityType: s.optional(s.lazy(() => entityTypeSchema)),
    entityId: s.optional(s.string()),
    _keysMap: {
      authCode: "AuthCode",
      sessionId: "SessionId",
      entityType: "EntityType",
      entityId: "EntityId",
    },
  },
  { additionalProperties: s.json() },
);
