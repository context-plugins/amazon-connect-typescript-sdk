import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListTaskTemplates = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusListTaskTemplates =
  | (typeof StatusListTaskTemplates)[keyof typeof StatusListTaskTemplates]
  | (string & {});

export const statusListTaskTemplatesSchema: EnumSchema<StatusListTaskTemplates> =
  s.enumOf<StatusListTaskTemplates>(StatusListTaskTemplates);
