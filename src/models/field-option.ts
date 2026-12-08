import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldOption = {
  /** FieldOptionName has max length 100 and disallows trailing spaces. */
  name: string;
  /** FieldOptionValue has max length 100 and must be alphanumeric with hyphens and underscores. */
  value: string;
  /** Describes whether the FieldOption is active (displayed) or inactive. */
  active: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldOptionSchema: Schema<FieldOption> = s.object<FieldOption>(
  {
    name: s.string(),
    value: s.string(),
    active: s.boolean(),
  },
  { additionalProperties: s.json() },
);
