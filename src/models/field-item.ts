import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FieldItem = {
  /** Unique identifier of a field. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldItemSchema: Schema<FieldItem> = s.object<FieldItem>(
  {
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
