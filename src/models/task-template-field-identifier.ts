import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskTemplateFieldIdentifier = {
  /** The name of the task template field. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateFieldIdentifierSchema: Schema<TaskTemplateFieldIdentifier> =
  s.object<TaskTemplateFieldIdentifier>(
    {
      name: s.optional(s.string()),
      _keysMap: {
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );
