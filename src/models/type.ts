import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of agent status. */
export const Type = {
  Routable: "ROUTABLE",
  Custom: "CUSTOM",
  Offline: "OFFLINE",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
