import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";
import {
  includeAmazonConnectServiceOperationsApiSchema,
  type IncludeAmazonConnectServiceOperationsApi,
} from "./include-amazon-connect-service-operations-api.js";

export type SegmentGroupStructure = {
  /** Holds the list of groups within the segment definition. */
  groups?: Group[];
  /** Define whether to include or exclude the profiles that fit the segment criteria. */
  include?: IncludeAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const segmentGroupStructureSchema: Schema<SegmentGroupStructure> = s.object<SegmentGroupStructure>(
  {
    groups: s.optional(s.array(s.lazy(() => groupSchema))),
    include: s.optional(s.lazy(() => includeAmazonConnectServiceOperationsApiSchema)),
    _keysMap: {
      groups: "Groups",
      include: "Include",
    },
  },
  { additionalProperties: s.json() },
);
