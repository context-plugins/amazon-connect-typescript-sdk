import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskTemplateFieldIdentifierSchema,
  type TaskTemplateFieldIdentifier,
} from "./task-template-field-identifier.js";
import {
  typeAmazonConnectServiceTaskApiSchema,
  type TypeAmazonConnectServiceTaskApi,
} from "./type-amazon-connect-service-task-api.js";

export type TaskTemplateField = {
  id: TaskTemplateFieldIdentifier;
  /** The description of the field. */
  description?: string;
  /** Indicates the type of field. */
  type?: TypeAmazonConnectServiceTaskApi;
  /** A list of options for a single select field. */
  singleSelectOptions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateFieldSchema: Schema<TaskTemplateField> = s.object<TaskTemplateField>(
  {
    id: taskTemplateFieldIdentifierSchema,
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonConnectServiceTaskApiSchema)),
    singleSelectOptions: s.optional(s.array(s.string())),
    _keysMap: {
      id: "Id",
      description: "Description",
      type: "Type",
      singleSelectOptions: "SingleSelectOptions",
    },
  },
  { additionalProperties: s.json() },
);
