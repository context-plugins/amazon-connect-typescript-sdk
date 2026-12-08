import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskTemplateDefaultFieldValueSchema,
  type TaskTemplateDefaultFieldValue,
} from "./task-template-default-field-value.js";

export type TaskTemplateDefaults = {
  /** Default value for the field. */
  defaultFieldValues?: TaskTemplateDefaultFieldValue[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateDefaultsSchema: Schema<TaskTemplateDefaults> = s.object<TaskTemplateDefaults>(
  {
    defaultFieldValues: s.optional(s.array(s.lazy(() => taskTemplateDefaultFieldValueSchema))),
    _keysMap: {
      defaultFieldValues: "DefaultFieldValues",
    },
  },
  { additionalProperties: s.json() },
);
