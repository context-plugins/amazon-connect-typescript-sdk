import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskTemplateFieldIdentifierSchema,
  type TaskTemplateFieldIdentifier,
} from "./task-template-field-identifier.js";

export type TaskTemplateDefaultFieldValue = {
  id?: TaskTemplateFieldIdentifier;
  /** Default value for the field. */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateDefaultFieldValueSchema: Schema<TaskTemplateDefaultFieldValue> =
  s.object<TaskTemplateDefaultFieldValue>(
    {
      id: s.optional(s.lazy(() => taskTemplateFieldIdentifierSchema)),
      defaultValue: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        defaultValue: "DefaultValue",
      },
    },
    { additionalProperties: s.json() },
  );
