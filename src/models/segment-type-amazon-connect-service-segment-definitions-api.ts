import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The segment type. Classic : Segments created using traditional SegmentGroup structure Enhanced :
 * Segments created using SQL queries
 */
export const SegmentTypeAmazonConnectServiceSegmentDefinitionsApi = {
  Classic: "CLASSIC",
  Enhanced: "ENHANCED",
} as const;
export type SegmentTypeAmazonConnectServiceSegmentDefinitionsApi =
  | (typeof SegmentTypeAmazonConnectServiceSegmentDefinitionsApi)[keyof typeof SegmentTypeAmazonConnectServiceSegmentDefinitionsApi]
  | (string & {});

export const segmentTypeAmazonConnectServiceSegmentDefinitionsApiSchema: EnumSchema<SegmentTypeAmazonConnectServiceSegmentDefinitionsApi> =
  s.enumOf<SegmentTypeAmazonConnectServiceSegmentDefinitionsApi>(
    SegmentTypeAmazonConnectServiceSegmentDefinitionsApi,
  );
