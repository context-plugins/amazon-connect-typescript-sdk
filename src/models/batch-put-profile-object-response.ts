import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchPutProfileObjectErrorItemSchema,
  type BatchPutProfileObjectErrorItem,
} from "./batch-put-profile-object-error-item.js";
import {
  batchPutProfileObjectResponseItemSchema,
  type BatchPutProfileObjectResponseItem,
} from "./batch-put-profile-object-response-item.js";

export type BatchPutProfileObjectResponse = {
  /** A list of items that were successfully added to the domain. */
  successful?: BatchPutProfileObjectResponseItem[];
  /** A list of items that failed to be added to the domain. */
  failed?: BatchPutProfileObjectErrorItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutProfileObjectResponseSchema: Schema<BatchPutProfileObjectResponse> =
  s.object<BatchPutProfileObjectResponse>(
    {
      successful: s.optional(s.array(s.lazy(() => batchPutProfileObjectResponseItemSchema))),
      failed: s.optional(s.array(s.lazy(() => batchPutProfileObjectErrorItemSchema))),
      _keysMap: {
        successful: "Successful",
        failed: "Failed",
      },
    },
    { additionalProperties: s.json() },
  );
