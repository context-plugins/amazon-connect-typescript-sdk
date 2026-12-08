import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type FieldIdentifierUnion = {
  /** The unique identifier of the field. */
  id?: string;
  /** The name of the field. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fieldIdentifierUnionSchema: Schema<FieldIdentifierUnion> = s.object<FieldIdentifierUnion>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
