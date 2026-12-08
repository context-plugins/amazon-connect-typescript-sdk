import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The identity management type of the instance. */
export const IdentityManagementTypeInstanceSummary = {
  Saml: "SAML",
  ConnectManaged: "CONNECT_MANAGED",
  ExistingDirectory: "EXISTING_DIRECTORY",
} as const;
export type IdentityManagementTypeInstanceSummary =
  | (typeof IdentityManagementTypeInstanceSummary)[keyof typeof IdentityManagementTypeInstanceSummary]
  | (string & {});

export const identityManagementTypeInstanceSummarySchema: EnumSchema<IdentityManagementTypeInstanceSummary> =
  s.enumOf<IdentityManagementTypeInstanceSummary>(IdentityManagementTypeInstanceSummary);
