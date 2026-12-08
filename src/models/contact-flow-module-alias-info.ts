import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowModuleAliasInfo = {
  /** The identifier of the flow module. */
  contactFlowModuleId?: string;
  /** The Amazon Resource Name (ARN) of the flow module. */
  contactFlowModuleArn?: string;
  /** The identifier of the alias. */
  aliasId?: string;
  /** The version of the flow module. */
  version?: number;
  /** The name of the alias. */
  name?: string;
  /** The description of the alias. */
  description?: string;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleAliasInfoSchema: Schema<ContactFlowModuleAliasInfo> =
  s.object<ContactFlowModuleAliasInfo>(
    {
      contactFlowModuleId: s.optional(s.string()),
      contactFlowModuleArn: s.optional(s.string()),
      aliasId: s.optional(s.string()),
      version: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      lastModifiedRegion: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      _keysMap: {
        contactFlowModuleId: "ContactFlowModuleId",
        contactFlowModuleArn: "ContactFlowModuleArn",
        aliasId: "AliasId",
        version: "Version",
        name: "Name",
        description: "Description",
        lastModifiedRegion: "LastModifiedRegion",
        lastModifiedTime: "LastModifiedTime",
      },
    },
    { additionalProperties: s.json() },
  );
