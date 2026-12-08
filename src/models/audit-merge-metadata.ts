import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuditMergeMetadata = {
  /**
   * The unique identifier of the merge. All audit events produced by the same merge, on both cases,
   * have the same value. Use it to group the changes that a merge made.
   */
  mergeEventId: string;
  /** The unique identifier of the primary case of the merge. */
  primaryCaseId: string;
  /** The unique identifier of the secondary case of the merge. */
  secondaryCaseId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditMergeMetadataSchema: Schema<AuditMergeMetadata> = s.object<AuditMergeMetadata>(
  {
    mergeEventId: s.string(),
    primaryCaseId: s.string(),
    secondaryCaseId: s.string(),
  },
  { additionalProperties: s.json() },
);
