import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Contact Lens output type to be returned. */
export const OutputType = {
  Raw: "Raw",
  Redacted: "Redacted",
} as const;
export type OutputType = (typeof OutputType)[keyof typeof OutputType] | (string & {});

export const outputTypeSchema: EnumSchema<OutputType> = s.enumOf<OutputType>(OutputType);
