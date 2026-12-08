import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The gender with which the customer identifies. */
export const Gender = {
  Male: "MALE",
  Female: "FEMALE",
  Unspecified: "UNSPECIFIED",
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender] | (string & {});

export const genderSchema: EnumSchema<Gender> = s.enumOf<Gender>(Gender);
