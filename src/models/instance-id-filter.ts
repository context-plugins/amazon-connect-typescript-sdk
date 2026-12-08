import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceIdFilter = {
  value: string;
  operator: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIdFilterSchema: Schema<InstanceIdFilter> = s.object<InstanceIdFilter>(
  {
    value: s.string(),
    operator: s.string(),
  },
  { additionalProperties: s.json() },
);
