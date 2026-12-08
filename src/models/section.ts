import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldGroupSchema, type FieldGroup } from "./field-group.js";

/** Exactly one member is set. */
export type Section = {
  fieldGroup?: FieldGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sectionSchema: Schema<Section> = s.object<Section>(
  {
    fieldGroup: s.optional(s.lazy(() => fieldGroupSchema)),
  },
  { additionalProperties: s.json() },
);
