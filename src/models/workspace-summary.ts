import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceSummary = {
  /** The unique identifier of the workspace. */
  id?: string;
  /** The name of the workspace. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the workspace. */
  arn?: string;
  /** The timestamp when the workspace was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where the workspace was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceSummarySchema: Schema<WorkspaceSummary> = s.object<WorkspaceSummary>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    arn: s.optional(s.string()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      name: "Name",
      arn: "Arn",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
