import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope or boundary of the integration item's applicability. */
export const ScopeListIntegrationItem = {
  Profile: "PROFILE",
  Domain: "DOMAIN",
} as const;
export type ScopeListIntegrationItem =
  | (typeof ScopeListIntegrationItem)[keyof typeof ScopeListIntegrationItem]
  | (string & {});

export const scopeListIntegrationItemSchema: EnumSchema<ScopeListIntegrationItem> =
  s.enumOf<ScopeListIntegrationItem>(ScopeListIntegrationItem);
