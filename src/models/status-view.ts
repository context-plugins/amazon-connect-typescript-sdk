import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the view status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
 * validation on the content.
 */
export const StatusView = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusView = (typeof StatusView)[keyof typeof StatusView] | (string & {});

export const statusViewSchema: EnumSchema<StatusView> = s.enumOf<StatusView>(StatusView);
