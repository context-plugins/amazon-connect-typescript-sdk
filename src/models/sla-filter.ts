import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SlaFilter = {
  /** Name of an SLA. */
  name?: string;
  /** Status of an SLA. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const slaFilterSchema: Schema<SlaFilter> = s.object<SlaFilter>(
  {
    name: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
