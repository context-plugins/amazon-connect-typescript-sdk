import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedFileInvalidRequestExceptionReasonSchema,
  type AttachedFileInvalidRequestExceptionReason,
} from "./attached-file-invalid-request-exception-reason.js";

/** Exactly one member is set. */
export type InvalidRequestExceptionReason = {
  /** Reason why the StartAttachedFiledUpload request was invalid. */
  attachedFileInvalidRequestExceptionReason?: AttachedFileInvalidRequestExceptionReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidRequestExceptionReasonSchema: Schema<InvalidRequestExceptionReason> =
  s.object<InvalidRequestExceptionReason>(
    {
      attachedFileInvalidRequestExceptionReason: s.optional(
        s.lazy(() => attachedFileInvalidRequestExceptionReasonSchema),
      ),
      _keysMap: {
        attachedFileInvalidRequestExceptionReason: "AttachedFileInvalidRequestExceptionReason",
      },
    },
    { additionalProperties: s.json() },
  );
