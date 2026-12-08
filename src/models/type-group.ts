import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines how to interact with the profiles found in the current filtering. */
export const TypeGroup = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type TypeGroup = (typeof TypeGroup)[keyof typeof TypeGroup] | (string & {});

export const typeGroupSchema: EnumSchema<TypeGroup> = s.enumOf<TypeGroup>(TypeGroup);
