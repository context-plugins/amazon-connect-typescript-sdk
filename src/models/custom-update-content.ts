import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";

export type CustomUpdateContent = {
  /**
   * List of updated field values for the Custom related item. All existing and new fields, and
   * their associated values should be included. Fields not included as part of this request will be
   * removed.
   */
  fields: CasesFieldValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customUpdateContentSchema: Schema<CustomUpdateContent> = s.object<CustomUpdateContent>(
  {
    fields: s.array(s.lazy(() => casesFieldValueSchema)),
  },
  { additionalProperties: s.json() },
);
