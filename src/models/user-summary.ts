import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserSummary = {
  /** The identifier of the user account. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the user account. */
  arn?: string;
  /** The Connect Customer user name of the user account. */
  username?: string;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSummarySchema: Schema<UserSummary> = s.object<UserSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    username: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      username: "Username",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
