import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AuthenticationProfileSummary = {
  /** The unique identifier of the authentication profile. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the authentication profile summary. */
  arn?: string;
  /** The name of the authentication profile summary. */
  name?: string;
  /**
   * Shows whether the authentication profile is the default authentication profile for the Connect
   * Customer instance. The default authentication profile applies to all agents in an Connect
   * Customer instance, unless overridden by another authentication profile.
   */
  isDefault?: boolean;
  /** The timestamp when the authentication profile summary was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region when the authentication profile summary was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationProfileSummarySchema: Schema<AuthenticationProfileSummary> =
  s.object<AuthenticationProfileSummary>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        name: "Name",
        isDefault: "IsDefault",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
