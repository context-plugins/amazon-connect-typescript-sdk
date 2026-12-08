import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsFailedRequest = {
  clientToken?: string;
  id?: string;
  failureCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsFailedRequestSchema: Schema<ConnectCampaignsFailedRequest> =
  s.object<ConnectCampaignsFailedRequest>(
    {
      clientToken: s.optional(s.string()),
      id: s.optional(s.string()),
      failureCode: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
