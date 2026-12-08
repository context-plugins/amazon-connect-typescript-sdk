import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictResolutionSchema, type ConflictResolution } from "./conflict-resolution.js";
import { consolidationSchema, type Consolidation } from "./consolidation.js";

export type AutoMerging = {
  /** The flag that enables the auto-merging of duplicate profiles. */
  enabled: boolean;
  consolidation?: Consolidation;
  conflictResolution?: ConflictResolution;
  /**
   * A number between 0 and 1 that represents the minimum confidence score required for profiles
   * within a matching group to be merged during the auto-merge process. A higher score means higher
   * similarity required to merge profiles.
   */
  minAllowedConfidenceScoreForMerging?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoMergingSchema: Schema<AutoMerging> = s.object<AutoMerging>(
  {
    enabled: s.boolean(),
    consolidation: s.optional(s.lazy(() => consolidationSchema)),
    conflictResolution: s.optional(s.lazy(() => conflictResolutionSchema)),
    minAllowedConfidenceScoreForMerging: s.optional(s.float64()),
    _keysMap: {
      enabled: "Enabled",
      consolidation: "Consolidation",
      conflictResolution: "ConflictResolution",
      minAllowedConfidenceScoreForMerging: "MinAllowedConfidenceScoreForMerging",
    },
  },
  { additionalProperties: s.json() },
);
