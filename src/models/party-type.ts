import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of profile used to describe the customer. */
export const PartyType = {
  Individual: "INDIVIDUAL",
  Business: "BUSINESS",
  Other: "OTHER",
} as const;
export type PartyType = (typeof PartyType)[keyof typeof PartyType] | (string & {});

export const partyTypeSchema: EnumSchema<PartyType> = s.enumOf<PartyType>(PartyType);
