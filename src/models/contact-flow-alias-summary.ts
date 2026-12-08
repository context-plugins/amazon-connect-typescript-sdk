import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowAliasSummary = {
  /** The Amazon Resource Name (ARN) of the flow alias. */
  arn?: string;
  /** The identifier of the alias. */
  aliasId?: string;
  /** The version of the flow. */
  version?: number;
  /** The name of the alias. */
  aliasName?: string;
  /** The description of the alias. */
  aliasDescription?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowAliasSummarySchema: Schema<ContactFlowAliasSummary> =
  s.object<ContactFlowAliasSummary>(
    {
      arn: s.optional(s.string()),
      aliasId: s.optional(s.string()),
      version: s.optional(s.int()),
      aliasName: s.optional(s.string()),
      aliasDescription: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        aliasId: "AliasId",
        version: "Version",
        aliasName: "AliasName",
        aliasDescription: "AliasDescription",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
