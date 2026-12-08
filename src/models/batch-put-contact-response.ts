import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedRequestSchema, type FailedRequest } from "./failed-request.js";
import { successfulRequestSchema, type SuccessfulRequest } from "./successful-request.js";

export type BatchPutContactResponse = {
  /** List of requests for which contact was successfully created. */
  successfulRequestList?: SuccessfulRequest[];
  /** List of requests for which contact creation failed. */
  failedRequestList?: FailedRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutContactResponseSchema: Schema<BatchPutContactResponse> =
  s.object<BatchPutContactResponse>(
    {
      successfulRequestList: s.optional(s.array(s.lazy(() => successfulRequestSchema))),
      failedRequestList: s.optional(s.array(s.lazy(() => failedRequestSchema))),
      _keysMap: {
        successfulRequestList: "SuccessfulRequestList",
        failedRequestList: "FailedRequestList",
      },
    },
    { additionalProperties: s.json() },
  );
