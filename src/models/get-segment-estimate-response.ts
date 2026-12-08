import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetSegmentEstimateResponseSchema,
  type StatusGetSegmentEstimateResponse,
} from "./status-get-segment-estimate-response.js";

export type GetSegmentEstimateResponse = {
  /** The unique name of the domain. */
  domainName?: string;
  /** The QueryId which is the same as the value passed in QueryId. */
  estimateId?: string;
  /** The current status of the query. */
  status?: StatusGetSegmentEstimateResponse;
  /** The estimated number of profiles contained in the segment. */
  estimate?: string;
  /** The error message if there is any error. */
  message?: string;
  /** The status code of the segment estimate. */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSegmentEstimateResponseSchema: Schema<GetSegmentEstimateResponse> =
  s.object<GetSegmentEstimateResponse>(
    {
      domainName: s.optional(s.string()),
      estimateId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetSegmentEstimateResponseSchema)),
      estimate: s.optional(s.string()),
      message: s.optional(s.string()),
      statusCode: s.optional(s.int()),
      _keysMap: {
        domainName: "DomainName",
        estimateId: "EstimateId",
        status: "Status",
        estimate: "Estimate",
        message: "Message",
        statusCode: "StatusCode",
      },
    },
    { additionalProperties: s.json() },
  );
