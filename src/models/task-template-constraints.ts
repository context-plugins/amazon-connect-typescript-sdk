import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invisibleFieldInfoSchema, type InvisibleFieldInfo } from "./invisible-field-info.js";
import { readOnlyFieldInfoSchema, type ReadOnlyFieldInfo } from "./read-only-field-info.js";
import { requiredFieldInfoSchema, type RequiredFieldInfo } from "./required-field-info.js";

export type TaskTemplateConstraints = {
  /** Lists the fields that are required to be filled by agents. */
  requiredFields?: RequiredFieldInfo[];
  /** Lists the fields that are read-only to agents, and cannot be edited. */
  readOnlyFields?: ReadOnlyFieldInfo[];
  /** Lists the fields that are invisible to agents. */
  invisibleFields?: InvisibleFieldInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateConstraintsSchema: Schema<TaskTemplateConstraints> =
  s.object<TaskTemplateConstraints>(
    {
      requiredFields: s.optional(s.array(s.lazy(() => requiredFieldInfoSchema))),
      readOnlyFields: s.optional(s.array(s.lazy(() => readOnlyFieldInfoSchema))),
      invisibleFields: s.optional(s.array(s.lazy(() => invisibleFieldInfoSchema))),
      _keysMap: {
        requiredFields: "RequiredFields",
        readOnlyFields: "ReadOnlyFields",
        invisibleFields: "InvisibleFields",
      },
    },
    { additionalProperties: s.json() },
  );
