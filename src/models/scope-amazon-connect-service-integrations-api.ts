import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the integration applies to profile level data (associated with profiles) or
 * domain level data (not associated with any specific profile). The default value is PROFILE.
 */
export const ScopeAmazonConnectServiceIntegrationsApi = {
  Profile: "PROFILE",
  Domain: "DOMAIN",
} as const;
export type ScopeAmazonConnectServiceIntegrationsApi =
  | (typeof ScopeAmazonConnectServiceIntegrationsApi)[keyof typeof ScopeAmazonConnectServiceIntegrationsApi]
  | (string & {});

export const scopeAmazonConnectServiceIntegrationsApiSchema: EnumSchema<ScopeAmazonConnectServiceIntegrationsApi> =
  s.enumOf<ScopeAmazonConnectServiceIntegrationsApi>(ScopeAmazonConnectServiceIntegrationsApi);
