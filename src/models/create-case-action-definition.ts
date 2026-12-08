import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldValueSchema, type FieldValue } from "./field-value.js";

export type CreateCaseActionDefinition = {
  /** An array of objects with Field ID and Value data. */
  fields: FieldValue[];
  /** A unique identifier of a template. */
  templateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCaseActionDefinitionSchema: Schema<CreateCaseActionDefinition> =
  s.object<CreateCaseActionDefinition>(
    {
      fields: s.array(s.lazy(() => fieldValueSchema)),
      templateId: s.string(),
      _keysMap: {
        fields: "Fields",
        templateId: "TemplateId",
      },
    },
    { additionalProperties: s.json() },
  );
