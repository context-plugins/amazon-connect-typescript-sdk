import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSegmentDefinitionResponse = {
  /** A message that indicates the delete request is done. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSegmentDefinitionResponseSchema: Schema<DeleteSegmentDefinitionResponse> =
  s.object<DeleteSegmentDefinitionResponse>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
