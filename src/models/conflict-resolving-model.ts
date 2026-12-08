import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How the auto-merging process should resolve conflicts between different profiles. RECENCY: Uses
 * the data that was most recently updated. SOURCE: Uses the data from a specific source. For
 * example, if a company has been aquired or two departments have merged, data from the specified
 * source is used. If two duplicate profiles are from the same source, then RECENCY is used again.
 */
export const ConflictResolvingModel = {
  Recency: "RECENCY",
  Source: "SOURCE",
} as const;
export type ConflictResolvingModel =
  | (typeof ConflictResolvingModel)[keyof typeof ConflictResolvingModel]
  | (string & {});

export const conflictResolvingModelSchema: EnumSchema<ConflictResolvingModel> =
  s.enumOf<ConflictResolvingModel>(ConflictResolvingModel);
