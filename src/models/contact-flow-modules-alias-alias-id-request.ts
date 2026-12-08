import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModulesAliasAliasIdRequest = {
  /** The name of the alias. */
  name?: string;
  /** The description of the alias. */
  description?: string;
  /** The version of the flow module. */
  contactFlowModuleVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModulesAliasAliasIdRequestSchema: Schema<ContactFlowModulesAliasAliasIdRequest> =
  s.object<ContactFlowModulesAliasAliasIdRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contactFlowModuleVersion: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        description: "Description",
        contactFlowModuleVersion: "ContactFlowModuleVersion",
      },
    },
    { additionalProperties: s.json() },
  );
