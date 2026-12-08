import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PublishStatusListRules = {
  Draft: "DRAFT",
  Published: "PUBLISHED",
} as const;
export type PublishStatusListRules =
  | (typeof PublishStatusListRules)[keyof typeof PublishStatusListRules]
  | (string & {});

export const publishStatusListRulesSchema: EnumSchema<PublishStatusListRules> =
  s.enumOf<PublishStatusListRules>(PublishStatusListRules);
