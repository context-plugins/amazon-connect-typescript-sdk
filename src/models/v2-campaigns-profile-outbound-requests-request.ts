import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileOutboundRequestSchema, type ProfileOutboundRequest } from "./profile-outbound-request.js";

export type V2CampaignsProfileOutboundRequestsRequest = {
  profileOutboundRequests: ProfileOutboundRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2CampaignsProfileOutboundRequestsRequestSchema: Schema<V2CampaignsProfileOutboundRequestsRequest> =
  s.object<V2CampaignsProfileOutboundRequestsRequest>(
    {
      profileOutboundRequests: s.array(s.lazy(() => profileOutboundRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
