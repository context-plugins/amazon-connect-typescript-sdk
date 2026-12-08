import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetContactAttributesResponse = {
  /** Information about the attributes. */
  attributes?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactAttributesResponseSchema: Schema<GetContactAttributesResponse> =
  s.object<GetContactAttributesResponse>(
    {
      attributes: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        attributes: "Attributes",
      },
    },
    { additionalProperties: s.json() },
  );
