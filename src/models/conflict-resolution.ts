import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictResolvingModelSchema, type ConflictResolvingModel } from "./conflict-resolving-model.js";

export type ConflictResolution = {
  /**
   * How the auto-merging process should resolve conflicts between different profiles. RECENCY: Uses
   * the data that was most recently updated. SOURCE: Uses the data from a specific source. For
   * example, if a company has been aquired or two departments have merged, data from the specified
   * source is used. If two duplicate profiles are from the same source, then RECENCY is used again.
   */
  conflictResolvingModel: ConflictResolvingModel;
  /**
   * The ObjectType name that is used to resolve profile merging conflicts when choosing SOURCE as
   * the ConflictResolvingModel.
   */
  sourceName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictResolutionSchema: Schema<ConflictResolution> = s.object<ConflictResolution>(
  {
    conflictResolvingModel: conflictResolvingModelSchema,
    sourceName: s.optional(s.string()),
    _keysMap: {
      conflictResolvingModel: "ConflictResolvingModel",
      sourceName: "SourceName",
    },
  },
  { additionalProperties: s.json() },
);
