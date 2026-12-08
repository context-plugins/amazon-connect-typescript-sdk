import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LexVersion = {
  V1: "V1",
  V2: "V2",
} as const;
export type LexVersion = (typeof LexVersion)[keyof typeof LexVersion] | (string & {});

export const lexVersionSchema: EnumSchema<LexVersion> = s.enumOf<LexVersion>(LexVersion);
