import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModulesAliasRequest = {
  /** The description of the alias. */
  description?: string;
  /** The version of the flow module. */
  contactFlowModuleVersion: number;
  /** The name of the alias. */
  aliasName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesAliasRequestSchema: Schema<ContactFlowModulesAliasRequest> =
  s.object<ContactFlowModulesAliasRequest>(
    {
      description: s.optional(s.string()),
      contactFlowModuleVersion: s.int(),
      aliasName: s.string(),
      _keysMap: {
        description: "Description",
        contactFlowModuleVersion: "ContactFlowModuleVersion",
        aliasName: "AliasName",
      },
    },
    { additionalProperties: s.json() },
  );
