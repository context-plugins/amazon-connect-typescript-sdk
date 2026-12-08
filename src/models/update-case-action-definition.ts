import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldValueSchema, type FieldValue } from "./field-value.js";

export type UpdateCaseActionDefinition = {
  /** An array of objects with Field ID and Value data. */
  fields: FieldValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCaseActionDefinitionSchema: Schema<UpdateCaseActionDefinition> =
  s.object<UpdateCaseActionDefinition>(
    {
      fields: s.array(s.lazy(() => fieldValueSchema)),
      _keysMap: {
        fields: "Fields",
      },
    },
    { additionalProperties: s.json() },
  );
