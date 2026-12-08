import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModuleAliasSummary = {
  /** The Amazon Resource Name (ARN) of the flow module alias. */
  arn?: string;
  /** The identifier of the alias. */
  aliasId?: string;
  /** The version of the flow module. */
  version?: number;
  /** The name of the alias. */
  aliasName?: string;
  /** The description of the alias. */
  aliasDescription?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleAliasSummarySchema: Schema<ContactFlowModuleAliasSummary> =
  s.object<ContactFlowModuleAliasSummary>(
    {
      arn: s.optional(s.string()),
      aliasId: s.optional(s.string()),
      version: s.optional(s.int()),
      aliasName: s.optional(s.string()),
      aliasDescription: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        arn: "Arn",
        aliasId: "AliasId",
        version: "Version",
        aliasName: "AliasName",
        aliasDescription: "AliasDescription",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
