import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status of the rule. */
export const PublishStatus = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
} as const;
export type PublishStatus = (typeof PublishStatus)[keyof typeof PublishStatus] | (string & {});

export const publishStatusSchema: EnumSchema<PublishStatus> = s.enumOf<PublishStatus>(PublishStatus);
