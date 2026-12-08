import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentGroupStructureSchema, type SegmentGroupStructure } from "./segment-group-structure.js";

export type DomainsSegmentEstimatesRequest = {
  segmentQuery?: SegmentGroupStructure;
  /** The segment SQL query. */
  segmentSqlQuery?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsSegmentEstimatesRequestSchema: Schema<DomainsSegmentEstimatesRequest> =
  s.object<DomainsSegmentEstimatesRequest>(
    {
      segmentQuery: s.optional(s.lazy(() => segmentGroupStructureSchema)),
      segmentSqlQuery: s.optional(s.string()),
      _keysMap: {
        segmentQuery: "SegmentQuery",
        segmentSqlQuery: "SegmentSqlQuery",
      },
    },
    { additionalProperties: s.json() },
  );
