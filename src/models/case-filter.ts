import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldFilterSchema, type FieldFilter } from "./field-filter.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

/** Exactly one member is set. */
export type CaseFilter = {
  /** Exactly one member is set. */
  field?: FieldFilter;
  /** Exactly one member is set. */
  not?: CaseFilter;
  /** Exactly one member is set. */
  tag?: TagFilter;
  /** Provides "and all" filtering. */
  andAll?: CaseFilter[];
  /** Provides "or all" filtering. */
  orAll?: CaseFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const caseFilterSchema: Schema<CaseFilter> = s.object<CaseFilter>(
  {
    field: s.optional(s.lazy(() => fieldFilterSchema)),
    not: s.optional(s.lazy(() => caseFilterSchema)),
    tag: s.optional(s.lazy(() => tagFilterSchema)),
    andAll: s.optional(s.array(s.lazy(() => caseFilterSchema))),
    orAll: s.optional(s.array(s.lazy(() => caseFilterSchema))),
  },
  { additionalProperties: s.json() },
);
