import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchPutProfileObjectRequestItem = {
  /**
   * A unique identifier for this item in the batch request. Used to correlate items in the
   * response.
   */
  id: string;
  /** A string that is serialized from a JSON object. */
  object: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchPutProfileObjectRequestItemSchema: Schema<BatchPutProfileObjectRequestItem> =
  s.object<BatchPutProfileObjectRequestItem>(
    {
      id: s.string(),
      object: s.string(),
      _keysMap: {
        id: "Id",
        object: "Object",
      },
    },
    { additionalProperties: s.json() },
  );
