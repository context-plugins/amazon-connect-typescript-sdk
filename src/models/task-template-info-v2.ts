import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskTemplateInfoV2 = {
  /** The Amazon Resource Name (ARN) of the task template used to create this contact. */
  arn?: string;
  /** The name of the task template used to create this contact. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskTemplateInfoV2Schema: Schema<TaskTemplateInfoV2> = s.object<TaskTemplateInfoV2>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
