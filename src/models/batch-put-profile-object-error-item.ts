import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchPutProfileObjectErrorItem = {
  /** The unique identifier of the item in the batch request that failed. */
  id: string;
  /** The HTTP status code for the error. */
  code: number;
  /** A message describing the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutProfileObjectErrorItemSchema: Schema<BatchPutProfileObjectErrorItem> =
  s.object<BatchPutProfileObjectErrorItem>(
    {
      id: s.string(),
      code: s.int(),
      message: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        code: "Code",
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
