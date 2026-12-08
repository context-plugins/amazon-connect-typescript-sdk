import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { casesFieldValueSchema, type CasesFieldValue } from "./cases-field-value.js";

export type CustomContent = {
  /** List of field values for the Custom related item. */
  fields: CasesFieldValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customContentSchema: Schema<CustomContent> = s.object<CustomContent>(
  {
    fields: s.array(s.lazy(() => casesFieldValueSchema)),
  },
  { additionalProperties: s.json() },
);
