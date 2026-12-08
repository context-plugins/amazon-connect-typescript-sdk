import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedCampaignStateResponseSchema,
  type FailedCampaignStateResponse,
} from "./failed-campaign-state-response.js";
import {
  successfulCampaignStateResponseSchema,
  type SuccessfulCampaignStateResponse,
} from "./successful-campaign-state-response.js";

export type GetCampaignStateBatchResponse = {
  successfulRequests?: SuccessfulCampaignStateResponse[];
  failedRequests?: FailedCampaignStateResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCampaignStateBatchResponseSchema: Schema<GetCampaignStateBatchResponse> =
  s.object<GetCampaignStateBatchResponse>(
    {
      successfulRequests: s.optional(s.array(s.lazy(() => successfulCampaignStateResponseSchema))),
      failedRequests: s.optional(s.array(s.lazy(() => failedCampaignStateResponseSchema))),
    },
    { additionalProperties: s.json() },
  );
