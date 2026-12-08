import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCampaignsInternalServerException = {
  message: string;
  xAmzErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCampaignsInternalServerExceptionSchema: Schema<ConnectCampaignsInternalServerException> =
  s.object<ConnectCampaignsInternalServerException>(
    {
      message: s.string(),
      xAmzErrorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
