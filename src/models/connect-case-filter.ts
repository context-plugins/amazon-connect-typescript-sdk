import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectCaseFilter = {
  /** A unique identifier of the case. */
  caseId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectCaseFilterSchema: Schema<ConnectCaseFilter> = s.object<ConnectCaseFilter>(
  {
    caseId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
