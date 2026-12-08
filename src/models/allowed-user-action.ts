import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AllowedUserAction = {
  Call: "CALL",
  Discard: "DISCARD",
} as const;
export type AllowedUserAction = (typeof AllowedUserAction)[keyof typeof AllowedUserAction] | (string & {});

export const allowedUserActionSchema: EnumSchema<AllowedUserAction> =
  s.enumOf<AllowedUserAction>(AllowedUserAction);
