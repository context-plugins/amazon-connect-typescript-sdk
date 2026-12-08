import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowsAliasRequest = {
  /** The description of the alias. */
  description?: string;
  /** The version of the flow. */
  contactFlowVersion: number;
  /** The name of the alias. */
  aliasName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsAliasRequestSchema: Schema<ContactFlowsAliasRequest> =
  s.object<ContactFlowsAliasRequest>(
    {
      description: s.optional(s.string()),
      contactFlowVersion: s.int(),
      aliasName: s.string(),
      _keysMap: {
        description: "Description",
        contactFlowVersion: "ContactFlowVersion",
        aliasName: "AliasName",
      },
    },
    { additionalProperties: s.json() },
  );
