import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The phone type. Valid values: SOFT_PHONE, DESK_PHONE. */
export const PhoneType = {
  SoftPhone: "SOFT_PHONE",
  DeskPhone: "DESK_PHONE",
} as const;
export type PhoneType = (typeof PhoneType)[keyof typeof PhoneType] | (string & {});

export const phoneTypeSchema: EnumSchema<PhoneType> = s.enumOf<PhoneType>(PhoneType);
