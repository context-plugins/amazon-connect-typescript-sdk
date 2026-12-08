import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowModuleAliasResponse = {
  /** The Amazon Resource Name (ARN) of the flow module. */
  contactFlowModuleArn?: string;
  /** The identifier of the alias. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowModuleAliasResponseSchema: Schema<CreateContactFlowModuleAliasResponse> =
  s.object<CreateContactFlowModuleAliasResponse>(
    {
      contactFlowModuleArn: s.optional(s.string()),
      id: s.optional(s.string()),
      _keysMap: {
        contactFlowModuleArn: "ContactFlowModuleArn",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
