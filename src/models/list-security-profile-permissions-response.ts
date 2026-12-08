import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSecurityProfilePermissionsResponse = {
  /**
   * The permissions granted to the security profile. For a complete list of valid permissions, see
   * List of security profile permissions.
   */
  permissions?: string[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfilePermissionsResponseSchema: Schema<ListSecurityProfilePermissionsResponse> =
  s.object<ListSecurityProfilePermissionsResponse>(
    {
      permissions: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      lastModifiedTime: s.optional(s.dateTime()),
      lastModifiedRegion: s.optional(s.string()),
      _keysMap: {
        permissions: "Permissions",
        nextToken: "NextToken",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedRegion: "LastModifiedRegion",
      },
    },
    { additionalProperties: s.json() },
  );
