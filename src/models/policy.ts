import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The redaction output policy that determines which versions of the transcript are stored. Valid
 * values: None | RedactedOnly | RedactedAndOriginal.
 */
export const Policy = {
  None: "None",
  RedactedOnly: "RedactedOnly",
  RedactedAndOriginal: "RedactedAndOriginal",
} as const;
export type Policy = (typeof Policy)[keyof typeof Policy] | (string & {});

export const policySchema: EnumSchema<Policy> = s.enumOf<Policy>(Policy);
