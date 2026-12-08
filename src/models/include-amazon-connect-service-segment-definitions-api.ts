import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Defines whether to include or exclude the profiles that fit the segment criteria. */
export const IncludeAmazonConnectServiceSegmentDefinitionsApi = {
  All: "ALL",
  Any: "ANY",
  None: "NONE",
} as const;
export type IncludeAmazonConnectServiceSegmentDefinitionsApi =
  | (typeof IncludeAmazonConnectServiceSegmentDefinitionsApi)[keyof typeof IncludeAmazonConnectServiceSegmentDefinitionsApi]
  | (string & {});

export const includeAmazonConnectServiceSegmentDefinitionsApiSchema: EnumSchema<IncludeAmazonConnectServiceSegmentDefinitionsApi> =
  s.enumOf<IncludeAmazonConnectServiceSegmentDefinitionsApi>(
    IncludeAmazonConnectServiceSegmentDefinitionsApi,
  );
