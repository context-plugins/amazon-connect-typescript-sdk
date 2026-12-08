import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The display mode of the single select question. */
export const DisplayAs = {
  Dropdown: "DROPDOWN",
  Radio: "RADIO",
} as const;
export type DisplayAs = (typeof DisplayAs)[keyof typeof DisplayAs] | (string & {});

export const displayAsSchema: EnumSchema<DisplayAs> = s.enumOf<DisplayAs>(DisplayAs);
