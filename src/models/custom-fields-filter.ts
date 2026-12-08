import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldFilterSchema, type FieldFilter } from "./field-filter.js";

/** Exactly one member is set. */
export type CustomFieldsFilter = {
  /** Exactly one member is set. */
  field?: FieldFilter;
  /** Exactly one member is set. */
  not?: CustomFieldsFilter;
  /** Provides "and all" filtering. */
  andAll?: CustomFieldsFilter[];
  /** Provides "or all" filtering. */
  orAll?: CustomFieldsFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customFieldsFilterSchema: Schema<CustomFieldsFilter> = s.object<CustomFieldsFilter>(
  {
    field: s.optional(s.lazy(() => fieldFilterSchema)),
    not: s.optional(s.lazy(() => customFieldsFilterSchema)),
    andAll: s.optional(s.array(s.lazy(() => customFieldsFilterSchema))),
    orAll: s.optional(s.array(s.lazy(() => customFieldsFilterSchema))),
  },
  { additionalProperties: s.json() },
);
