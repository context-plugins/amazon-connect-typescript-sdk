import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CasesContactFilter = {
  /** A list of channels to filter on for related items of type Contact. */
  channel?: string[];
  /** A unique identifier of a contact in Connect Customer. */
  contactArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const casesContactFilterSchema: Schema<CasesContactFilter> = s.object<CasesContactFilter>(
  {
    channel: s.optional(s.array(s.string())),
    contactArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
