import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  serviceQuotaExceededExceptionReasonSchema,
  type ServiceQuotaExceededExceptionReason,
} from "./service-quota-exceeded-exception-reason.js";

export type ServiceQuotaExceededExceptionError = {
  message?: string;
  /** Exactly one member is set. */
  reason?: ServiceQuotaExceededExceptionReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => serviceQuotaExceededExceptionReasonSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
