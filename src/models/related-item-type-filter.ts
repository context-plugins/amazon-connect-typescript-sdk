import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesContactFilterSchema, type CasesContactFilter } from "./cases-contact-filter.js";
import { connectCaseFilterSchema, type ConnectCaseFilter } from "./connect-case-filter.js";
import { customFilterSchema, type CustomFilter } from "./custom-filter.js";
import { fileFilterSchema, type FileFilter } from "./file-filter.js";
import { slaFilterSchema, type SlaFilter } from "./sla-filter.js";

/** Exactly one member is set. */
export type RelatedItemTypeFilter = {
  contact?: CasesContactFilter;
  comment?: Record<string, unknown>;
  file?: FileFilter;
  sla?: SlaFilter;
  connectCase?: ConnectCaseFilter;
  custom?: CustomFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relatedItemTypeFilterSchema: Schema<RelatedItemTypeFilter> = s.object<RelatedItemTypeFilter>(
  {
    contact: s.optional(s.lazy(() => casesContactFilterSchema)),
    comment: s.optional(s.record(s.string(), s.unknown())),
    file: s.optional(s.lazy(() => fileFilterSchema)),
    sla: s.optional(s.lazy(() => slaFilterSchema)),
    connectCase: s.optional(s.lazy(() => connectCaseFilterSchema)),
    custom: s.optional(s.lazy(() => customFilterSchema)),
  },
  { additionalProperties: s.json() },
);
