import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";
import {
  includeAmazonConnectServiceSegmentDefinitionsApiSchema,
  type IncludeAmazonConnectServiceSegmentDefinitionsApi,
} from "./include-amazon-connect-service-segment-definitions-api.js";

export type SegmentGroup = {
  /** Holds the list of groups within the segment definition. */
  groups?: Group[];
  /** Defines whether to include or exclude the profiles that fit the segment criteria. */
  include?: IncludeAmazonConnectServiceSegmentDefinitionsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentGroupSchema: Schema<SegmentGroup> = s.object<SegmentGroup>(
  {
    groups: s.optional(s.array(s.lazy(() => groupSchema))),
    include: s.optional(s.lazy(() => includeAmazonConnectServiceSegmentDefinitionsApiSchema)),
    _keysMap: {
      groups: "Groups",
      include: "Include",
    },
  },
  { additionalProperties: s.json() },
);
