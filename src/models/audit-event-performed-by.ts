import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type AuditEventPerformedBy = {
  /** Exactly one member is set. */
  user?: UserUnion;
  /** Unique identifier of an IAM role. */
  iamPrincipalArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventPerformedBySchema: Schema<AuditEventPerformedBy> = s.object<AuditEventPerformedBy>(
  {
    user: s.optional(s.lazy(() => userUnionSchema)),
    iamPrincipalArn: s.string(),
  },
  { additionalProperties: s.json() },
);
