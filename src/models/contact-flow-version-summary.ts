import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContactFlowVersionSummary = {
  /** The Amazon Resource Name (ARN) of the flow version. */
  arn?: string;
  /** The description of the flow version. */
  versionDescription?: string;
  /** The identifier of the flow version. */
  version?: number;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowVersionSummarySchema: Schema<ContactFlowVersionSummary> =
  s.object<ContactFlowVersionSummary>(
    {
      arn: s.optional(s.string()),
      versionDescription: s.optional(s.string()),
      version: s.optional(s.int()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        versionDescription: "VersionDescription",
        version: "Version",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
