import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  taskTemplateFieldIdentifierSchema,
  type TaskTemplateFieldIdentifier,
} from "./task-template-field-identifier.js";

export type InvisibleFieldInfo = {
  id?: TaskTemplateFieldIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invisibleFieldInfoSchema: Schema<InvisibleFieldInfo> = s.object<InvisibleFieldInfo>(
  {
    id: s.optional(s.lazy(() => taskTemplateFieldIdentifierSchema)),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
