import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsResourceNotFoundException = {
  message: string;
  xAmzErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsResourceNotFoundExceptionSchema: Schema<ConnectCampaignsResourceNotFoundException> =
  s.object<ConnectCampaignsResourceNotFoundException>(
    {
      message: s.string(),
      xAmzErrorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
