import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of identity management for your Connect Customer users. */
export const IdentityManagementTypeInstanceRequest = {
  Saml: "SAML",
  ConnectManaged: "CONNECT_MANAGED",
  ExistingDirectory: "EXISTING_DIRECTORY",
} as const;
export type IdentityManagementTypeInstanceRequest =
  | (typeof IdentityManagementTypeInstanceRequest)[keyof typeof IdentityManagementTypeInstanceRequest]
  | (string & {});

export const identityManagementTypeInstanceRequestSchema: EnumSchema<IdentityManagementTypeInstanceRequest> =
  s.enumOf<IdentityManagementTypeInstanceRequest>(IdentityManagementTypeInstanceRequest);
