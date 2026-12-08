import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedFileServiceQuotaExceededExceptionReasonSchema,
  type AttachedFileServiceQuotaExceededExceptionReason,
} from "./attached-file-service-quota-exceeded-exception-reason.js";

/** Exactly one member is set. */
export type ServiceQuotaExceededExceptionReason = {
  /** Total file size of all files or total number of files exceeds the service quota */
  attachedFileServiceQuotaExceededExceptionReason?: AttachedFileServiceQuotaExceededExceptionReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionReasonSchema: Schema<ServiceQuotaExceededExceptionReason> =
  s.object<ServiceQuotaExceededExceptionReason>(
    {
      attachedFileServiceQuotaExceededExceptionReason: s.optional(
        s.lazy(() => attachedFileServiceQuotaExceededExceptionReasonSchema),
      ),
      _keysMap: {
        attachedFileServiceQuotaExceededExceptionReason: "AttachedFileServiceQuotaExceededExceptionReason",
      },
    },
    { additionalProperties: s.json() },
  );
