import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import {
  realTimeContactAnalysisSegmentsFilterSchema,
  type RealTimeContactAnalysisSegmentsFilter,
} from "./real-time-contact-analysis-segments-filter.js";
import { segmentTypeSchema, type SegmentType } from "./segment-type.js";

export type ContactListRealTimeAnalysisSegmentsV2Request = {
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The Contact Lens output type to be returned. */
  outputType: OutputType;
  /**
   * Enum with segment types . Each value corresponds to a segment type returned in the segments
   * list of the API. Each segment type has its own structure. Different channels may have different
   * sets of supported segment types.
   */
  segmentTypes: SegmentType[];
  listFilter?: RealTimeContactAnalysisSegmentsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactListRealTimeAnalysisSegmentsV2RequestSchema: Schema<ContactListRealTimeAnalysisSegmentsV2Request> =
  s.object<ContactListRealTimeAnalysisSegmentsV2Request>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      outputType: outputTypeSchema,
      segmentTypes: s.array(s.lazy(() => segmentTypeSchema)),
      listFilter: s.optional(s.lazy(() => realTimeContactAnalysisSegmentsFilterSchema)),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        outputType: "OutputType",
        segmentTypes: "SegmentTypes",
        listFilter: "ListFilter",
      },
    },
    { additionalProperties: s.json() },
  );
