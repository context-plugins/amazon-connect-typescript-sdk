import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The identity management type. */
export const IdentityManagementType = {
  Saml: "SAML",
  ConnectManaged: "CONNECT_MANAGED",
  ExistingDirectory: "EXISTING_DIRECTORY",
} as const;
export type IdentityManagementType =
  | (typeof IdentityManagementType)[keyof typeof IdentityManagementType]
  | (string & {});

export const identityManagementTypeSchema: EnumSchema<IdentityManagementType> =
  s.enumOf<IdentityManagementType>(IdentityManagementType);
