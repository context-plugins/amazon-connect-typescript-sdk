import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectCampaignsFailedRequestSchema,
  type ConnectCampaignsFailedRequest,
} from "./connect-campaigns-failed-request.js";
import {
  connectCampaignsSuccessfulRequestSchema,
  type ConnectCampaignsSuccessfulRequest,
} from "./connect-campaigns-successful-request.js";

export type PutOutboundRequestBatchResponse = {
  successfulRequests?: ConnectCampaignsSuccessfulRequest[];
  failedRequests?: ConnectCampaignsFailedRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putOutboundRequestBatchResponseSchema: Schema<PutOutboundRequestBatchResponse> =
  s.object<PutOutboundRequestBatchResponse>(
    {
      successfulRequests: s.optional(s.array(s.lazy(() => connectCampaignsSuccessfulRequestSchema))),
      failedRequests: s.optional(s.array(s.lazy(() => connectCampaignsFailedRequestSchema))),
    },
    { additionalProperties: s.json() },
  );
