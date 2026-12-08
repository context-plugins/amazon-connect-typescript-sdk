import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether the application refreshes for each contact or refreshes only with each new
 * browser session.
 */
export const Scope = {
  CrossContacts: "CROSS_CONTACTS",
  PerContact: "PER_CONTACT",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
