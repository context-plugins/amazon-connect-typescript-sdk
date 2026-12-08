import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Makes echo reduction available to clients who connect to the meeting. */
export const EchoReduction = {
  Available: "AVAILABLE",
  Unavailable: "UNAVAILABLE",
} as const;
export type EchoReduction = (typeof EchoReduction)[keyof typeof EchoReduction] | (string & {});

export const echoReductionSchema: EnumSchema<EchoReduction> = s.enumOf<EchoReduction>(EchoReduction);
