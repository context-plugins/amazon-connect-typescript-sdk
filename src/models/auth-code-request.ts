import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authScopeSchema, type AuthScope } from "./auth-scope.js";

export type AuthCodeRequest = {
  scope: AuthScope;
  /**
   * The maximum duration of the session, in minutes. Minimum value of 1440 (24 hours). Maximum
   * value of 43200 (30 days). If no value is provided, the session will expire after 400 days.
   */
  maxSessionDurationMinutes?: number;
  /**
   * The duration of inactivity, in minutes, after which the session expires. Minimum value of 1440
   * (24 hours). Maximum value of 20160 (14 days).
   */
  sessionInactivityDurationMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authCodeRequestSchema: Schema<AuthCodeRequest> = s.object<AuthCodeRequest>(
  {
    scope: authScopeSchema,
    maxSessionDurationMinutes: s.optional(s.int()),
    sessionInactivityDurationMinutes: s.int(),
    _keysMap: {
      scope: "Scope",
      maxSessionDurationMinutes: "MaxSessionDurationMinutes",
      sessionInactivityDurationMinutes: "SessionInactivityDurationMinutes",
    },
  },
  { additionalProperties: s.json() },
);
