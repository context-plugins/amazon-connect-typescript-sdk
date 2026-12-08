import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { segmentGroupSchema, type SegmentGroup } from "./segment-group.js";
import { segmentSortSchema, type SegmentSort } from "./segment-sort.js";
import {
  segmentTypeAmazonConnectServiceSegmentDefinitionsApiSchema,
  type SegmentTypeAmazonConnectServiceSegmentDefinitionsApi,
} from "./segment-type-amazon-connect-service-segment-definitions-api.js";

export type GetSegmentDefinitionResponse = {
  /** The name of the segment definition. */
  segmentDefinitionName?: string;
  /** The display name of the segment definition. */
  displayName?: string;
  /** The description of the segment definition. */
  description?: string;
  segmentGroups?: SegmentGroup;
  segmentSort?: SegmentSort;
  /** The arn of the segment definition. */
  segmentDefinitionArn: string;
  /** The timestamp of when the segment definition was created. */
  createdAt?: Date;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** The segment SQL query. */
  segmentSqlQuery?: string;
  /**
   * The segment type. Classic : Segments created using traditional SegmentGroup structure Enhanced
   * : Segments created using SQL queries
   */
  segmentType?: SegmentTypeAmazonConnectServiceSegmentDefinitionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSegmentDefinitionResponseSchema: Schema<GetSegmentDefinitionResponse> =
  s.object<GetSegmentDefinitionResponse>(
    {
      segmentDefinitionName: s.optional(s.string()),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      segmentGroups: s.optional(s.lazy(() => segmentGroupSchema)),
      segmentSort: s.optional(s.lazy(() => segmentSortSchema)),
      segmentDefinitionArn: s.string(),
      createdAt: s.optional(s.dateTime()),
      tags: s.optional(s.record(s.string(), s.string())),
      segmentSqlQuery: s.optional(s.string()),
      segmentType: s.optional(s.lazy(() => segmentTypeAmazonConnectServiceSegmentDefinitionsApiSchema)),
      _keysMap: {
        segmentDefinitionName: "SegmentDefinitionName",
        displayName: "DisplayName",
        description: "Description",
        segmentGroups: "SegmentGroups",
        segmentSort: "SegmentSort",
        segmentDefinitionArn: "SegmentDefinitionArn",
        createdAt: "CreatedAt",
        tags: "Tags",
        segmentSqlQuery: "SegmentSqlQuery",
        segmentType: "SegmentType",
      },
    },
    { additionalProperties: s.json() },
  );
