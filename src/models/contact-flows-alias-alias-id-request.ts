import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowsAliasAliasIdRequest = {
  /** The name of the alias. */
  name?: string;
  /** The description of the alias. */
  description?: string;
  /** The version of the flow. */
  contactFlowVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowsAliasAliasIdRequestSchema: Schema<ContactFlowsAliasAliasIdRequest> =
  s.object<ContactFlowsAliasAliasIdRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contactFlowVersion: s.optional(s.int()),
      _keysMap: {
        name: "Name",
        description: "Description",
        contactFlowVersion: "ContactFlowVersion",
      },
    },
    { additionalProperties: s.json() },
  );
