import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  segmentTypeAmazonConnectServiceSegmentDefinitionsApiSchema,
  type SegmentTypeAmazonConnectServiceSegmentDefinitionsApi,
} from "./segment-type-amazon-connect-service-segment-definitions-api.js";

export type SegmentDefinitionItem = {
  /** Name of the segment definition. */
  segmentDefinitionName?: string;
  /** Display name of the segment definition. */
  displayName?: string;
  /** The description of the segment definition. */
  description?: string;
  /** The arn of the segment definition. */
  segmentDefinitionArn?: string;
  /** When the segment definition was created. */
  createdAt?: Date;
  /** The tags belonging to the segment definition. */
  tags?: Record<string, string>;
  /**
   * The segment type. Classic : Segments created using traditional SegmentGroup structure Enhanced
   * : Segments created using SQL queries
   */
  segmentType?: SegmentTypeAmazonConnectServiceSegmentDefinitionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentDefinitionItemSchema: Schema<SegmentDefinitionItem> = s.object<SegmentDefinitionItem>(
  {
    segmentDefinitionName: s.optional(s.string()),
    displayName: s.optional(s.string()),
    description: s.optional(s.string()),
    segmentDefinitionArn: s.optional(s.string()),
    createdAt: s.optional(s.dateTime()),
    tags: s.optional(s.record(s.string(), s.string())),
    segmentType: s.optional(s.lazy(() => segmentTypeAmazonConnectServiceSegmentDefinitionsApiSchema)),
    _keysMap: {
      segmentDefinitionName: "SegmentDefinitionName",
      displayName: "DisplayName",
      description: "Description",
      segmentDefinitionArn: "SegmentDefinitionArn",
      createdAt: "CreatedAt",
      tags: "Tags",
      segmentType: "SegmentType",
    },
  },
  { additionalProperties: s.json() },
);
