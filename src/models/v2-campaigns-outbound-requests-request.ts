import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outboundRequestSchema, type OutboundRequest } from "./outbound-request.js";

export type V2CampaignsOutboundRequestsRequest = {
  outboundRequests: OutboundRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsOutboundRequestsRequestSchema: Schema<V2CampaignsOutboundRequestsRequest> =
  s.object<V2CampaignsOutboundRequestsRequest>(
    {
      outboundRequests: s.array(s.lazy(() => outboundRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
