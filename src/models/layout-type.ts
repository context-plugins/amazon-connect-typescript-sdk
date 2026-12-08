import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of layout that can be used to view data under a Customer Profiles domain. */
export const LayoutType = {
  ProfileExplorer: "PROFILE_EXPLORER",
} as const;
export type LayoutType = (typeof LayoutType)[keyof typeof LayoutType] | (string & {});

export const layoutTypeSchema: EnumSchema<LayoutType> = s.enumOf<LayoutType>(LayoutType);
