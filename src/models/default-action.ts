import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An enablement action that if condition is not satisfied. */
export const DefaultAction = {
  Disable: "DISABLE",
  Enable: "ENABLE",
} as const;
export type DefaultAction = (typeof DefaultAction)[keyof typeof DefaultAction] | (string & {});

export const defaultActionSchema: EnumSchema<DefaultAction> = s.enumOf<DefaultAction>(DefaultAction);
