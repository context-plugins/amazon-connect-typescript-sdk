import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customFieldsFilterSchema, type CustomFieldsFilter } from "./custom-fields-filter.js";

export type CustomFilter = {
  /** Exactly one member is set. */
  fields?: CustomFieldsFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customFilterSchema: Schema<CustomFilter> = s.object<CustomFilter>(
  {
    fields: s.optional(s.lazy(() => customFieldsFilterSchema)),
  },
  { additionalProperties: s.json() },
);
