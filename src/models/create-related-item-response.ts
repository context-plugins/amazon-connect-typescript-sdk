import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRelatedItemResponse = {
  /** The unique identifier of the related item. */
  relatedItemId: string;
  /** The Amazon Resource Name (ARN) of the related item. */
  relatedItemArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRelatedItemResponseSchema: Schema<CreateRelatedItemResponse> =
  s.object<CreateRelatedItemResponse>(
    {
      relatedItemId: s.string(),
      relatedItemArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
