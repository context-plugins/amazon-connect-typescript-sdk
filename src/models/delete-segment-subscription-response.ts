import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSegmentSubscriptionResponse = {
  /** A confirmation message indicating the subscription was deleted successfully. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSegmentSubscriptionResponseSchema: Schema<DeleteSegmentSubscriptionResponse> =
  s.object<DeleteSegmentSubscriptionResponse>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
