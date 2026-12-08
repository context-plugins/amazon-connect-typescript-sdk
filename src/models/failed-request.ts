import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureReasonCodeSchema, type FailureReasonCode } from "./failure-reason-code.js";

export type FailedRequest = {
  /** Request identifier provided in the API call in the ContactDataRequest to create a contact. */
  requestIdentifier?: string;
  /** Reason code for the failure. */
  failureReasonCode?: FailureReasonCode;
  /** Why the request to create a contact failed. */
  failureReasonMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedRequestSchema: Schema<FailedRequest> = s.object<FailedRequest>(
  {
    requestIdentifier: s.optional(s.string()),
    failureReasonCode: s.optional(s.lazy(() => failureReasonCodeSchema)),
    failureReasonMessage: s.optional(s.string()),
    _keysMap: {
      requestIdentifier: "RequestIdentifier",
      failureReasonCode: "FailureReasonCode",
      failureReasonMessage: "FailureReasonMessage",
    },
  },
  { additionalProperties: s.json() },
);
