import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dialRequestSchema, type DialRequest } from "./dial-request.js";

export type CampaignsDialRequestsRequest = {
  dialRequests: DialRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const campaignsDialRequestsRequestSchema: Schema<CampaignsDialRequestsRequest> =
  s.object<CampaignsDialRequestsRequest>(
    {
      dialRequests: s.array(s.lazy(() => dialRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
