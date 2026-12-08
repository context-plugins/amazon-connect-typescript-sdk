import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTaskTemplateResponse = {
  /** The identifier of the task template resource. */
  id: string;
  /** The Amazon Resource Name (ARN) for the task template resource. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTaskTemplateResponseSchema: Schema<CreateTaskTemplateResponse> =
  s.object<CreateTaskTemplateResponse>(
    {
      id: s.string(),
      arn: s.string(),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
