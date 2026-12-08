import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the next contact entry. */
export const TypeNextContactEntry = {
  QuickConnect: "QUICK_CONNECT",
} as const;
export type TypeNextContactEntry =
  | (typeof TypeNextContactEntry)[keyof typeof TypeNextContactEntry]
  | (string & {});

export const typeNextContactEntrySchema: EnumSchema<TypeNextContactEntry> =
  s.enumOf<TypeNextContactEntry>(TypeNextContactEntry);
