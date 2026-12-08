import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conflictResolutionSchema, type ConflictResolution } from "./conflict-resolution.js";
import { consolidationSchema, type Consolidation } from "./consolidation.js";

export type DomainsIdentityResolutionJobsAutoMergingPreviewRequest = {
  consolidation: Consolidation;
  conflictResolution: ConflictResolution;
  /**
   * Minimum confidence score required for profiles within a matching group to be merged during the
   * auto-merge process.
   */
  minAllowedConfidenceScoreForMerging?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsIdentityResolutionJobsAutoMergingPreviewRequestSchema: Schema<DomainsIdentityResolutionJobsAutoMergingPreviewRequest> =
  s.object<DomainsIdentityResolutionJobsAutoMergingPreviewRequest>(
    {
      consolidation: consolidationSchema,
      conflictResolution: conflictResolutionSchema,
      minAllowedConfidenceScoreForMerging: s.optional(s.float64()),
      _keysMap: {
        consolidation: "Consolidation",
        conflictResolution: "ConflictResolution",
        minAllowedConfidenceScoreForMerging: "MinAllowedConfidenceScoreForMerging",
      },
    },
    { additionalProperties: s.json() },
  );
