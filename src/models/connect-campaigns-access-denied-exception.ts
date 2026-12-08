import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsAccessDeniedException = {
  message: string;
  xAmzErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsAccessDeniedExceptionSchema: Schema<ConnectCampaignsAccessDeniedException> =
  s.object<ConnectCampaignsAccessDeniedException>(
    {
      message: s.string(),
      xAmzErrorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
