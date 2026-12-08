import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditEventFieldSchema, type AuditEventField } from "./audit-event-field.js";
import { auditEventPerformedBySchema, type AuditEventPerformedBy } from "./audit-event-performed-by.js";
import { auditMergeMetadataSchema, type AuditMergeMetadata } from "./audit-merge-metadata.js";

export type AuditEvent = {
  /** Unique identifier of a case audit history event. */
  eventId: string;
  /**
   * The type of audit history event. Valid Values: Case.Created | Case.Updated |
   * RelatedItem.Created | RelatedItem.Updated | RelatedItem.Deleted | Case.Merged Case.Merged
   * summarizes a merge on each of the two cases that took part in it.
   */
  type: string;
  /** The Type of the related item. */
  relatedItemType?: string;
  /** Time at which an Audit History event took place. */
  performedTime: Date;
  /** A list of Case Audit History event fields. */
  fields: AuditEventField[];
  performedBy?: AuditEventPerformedBy;
  mergeMetadata?: AuditMergeMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditEventSchema: Schema<AuditEvent> = s.object<AuditEvent>(
  {
    eventId: s.string(),
    type: s.string(),
    relatedItemType: s.optional(s.string()),
    performedTime: s.dateTime(),
    fields: s.array(s.lazy(() => auditEventFieldSchema)),
    performedBy: s.optional(s.lazy(() => auditEventPerformedBySchema)),
    mergeMetadata: s.optional(s.lazy(() => auditMergeMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
