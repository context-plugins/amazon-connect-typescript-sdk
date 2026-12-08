import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { sourceSegmentSchema, type SourceSegment } from "./source-segment.js";
import {
  sourceTypeAmazonConnectServiceOperationsApiSchema,
  type SourceTypeAmazonConnectServiceOperationsApi,
} from "./source-type-amazon-connect-service-operations-api.js";
import { typeGroupSchema, type TypeGroup } from "./type-group.js";

export type Group = {
  /** Defines the attributes to segment on. */
  dimensions?: Dimension[];
  /** Defines the starting source of data. */
  sourceSegments?: SourceSegment[];
  /** Defines how to interact with the source data. */
  sourceType?: SourceTypeAmazonConnectServiceOperationsApi;
  /** Defines how to interact with the profiles found in the current filtering. */
  type?: TypeGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    sourceSegments: s.optional(s.array(s.lazy(() => sourceSegmentSchema))),
    sourceType: s.optional(s.lazy(() => sourceTypeAmazonConnectServiceOperationsApiSchema)),
    type: s.optional(s.lazy(() => typeGroupSchema)),
    _keysMap: {
      dimensions: "Dimensions",
      sourceSegments: "SourceSegments",
      sourceType: "SourceType",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
