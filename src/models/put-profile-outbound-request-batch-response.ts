import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedProfileOutboundRequestSchema,
  type FailedProfileOutboundRequest,
} from "./failed-profile-outbound-request.js";
import {
  successfulProfileOutboundRequestSchema,
  type SuccessfulProfileOutboundRequest,
} from "./successful-profile-outbound-request.js";

export type PutProfileOutboundRequestBatchResponse = {
  successfulRequests?: SuccessfulProfileOutboundRequest[];
  failedRequests?: FailedProfileOutboundRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putProfileOutboundRequestBatchResponseSchema: Schema<PutProfileOutboundRequestBatchResponse> =
  s.object<PutProfileOutboundRequestBatchResponse>(
    {
      successfulRequests: s.optional(s.array(s.lazy(() => successfulProfileOutboundRequestSchema))),
      failedRequests: s.optional(s.array(s.lazy(() => failedProfileOutboundRequestSchema))),
    },
    { additionalProperties: s.json() },
  );
