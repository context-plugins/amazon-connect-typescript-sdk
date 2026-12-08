import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldOptionSchema, type FieldOption } from "./field-option.js";

export type ListFieldOptionsResponse = {
  /** A list of FieldOption objects. */
  options: FieldOption[];
  /** The token for the next set of results. This is null if there are no more results to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFieldOptionsResponseSchema: Schema<ListFieldOptionsResponse> =
  s.object<ListFieldOptionsResponse>(
    {
      options: s.array(s.lazy(() => fieldOptionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
