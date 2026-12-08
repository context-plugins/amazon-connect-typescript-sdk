import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateContactFlowAliasResponse = {
  /** The Amazon Resource Name (ARN) of the flow. */
  contactFlowArn?: string;
  /** The identifier of the alias. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createContactFlowAliasResponseSchema: Schema<CreateContactFlowAliasResponse> =
  s.object<CreateContactFlowAliasResponse>(
    {
      contactFlowArn: s.optional(s.string()),
      id: s.optional(s.string()),
      _keysMap: {
        contactFlowArn: "ContactFlowArn",
        id: "Id",
      },
    },
    { additionalProperties: s.json() },
  );
