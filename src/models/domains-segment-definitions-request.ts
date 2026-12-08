import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentGroupSchema, type SegmentGroup } from "./segment-group.js";
import { segmentSortSchema, type SegmentSort } from "./segment-sort.js";

export type DomainsSegmentDefinitionsRequest = {
  /** The display name of the segment definition. */
  displayName: string;
  /** The description of the segment definition. */
  description?: string;
  segmentGroups?: SegmentGroup;
  /** The segment SQL query. */
  segmentSqlQuery?: string;
  segmentSort?: SegmentSort;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentDefinitionsRequestSchema: Schema<DomainsSegmentDefinitionsRequest> =
  s.object<DomainsSegmentDefinitionsRequest>(
    {
      displayName: s.string(),
      description: s.optional(s.string()),
      segmentGroups: s.optional(s.lazy(() => segmentGroupSchema)),
      segmentSqlQuery: s.optional(s.string()),
      segmentSort: s.optional(s.lazy(() => segmentSortSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        displayName: "DisplayName",
        description: "Description",
        segmentGroups: "SegmentGroups",
        segmentSqlQuery: "SegmentSqlQuery",
        segmentSort: "SegmentSort",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
