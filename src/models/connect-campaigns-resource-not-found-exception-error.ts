import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsResourceNotFoundExceptionError = {
  message: string;
  xAmzErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsResourceNotFoundExceptionErrorSchema: Schema<ConnectCampaignsResourceNotFoundExceptionError> =
  s.object<ConnectCampaignsResourceNotFoundExceptionError>(
    {
      message: s.string(),
      xAmzErrorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
