import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowModuleResponse = {
  /** The identifier of the flow module. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the flow module. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowModuleResponseSchema: Schema<CreateContactFlowModuleResponse> =
  s.object<CreateContactFlowModuleResponse>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
