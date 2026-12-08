import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspacesMetadataRequest = {
  /** The name of the workspace. */
  name?: string;
  /** The description of the workspace. */
  description?: string;
  /** The title displayed for the workspace. */
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesMetadataRequestSchema: Schema<WorkspacesMetadataRequest> =
  s.object<WorkspacesMetadataRequest>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      title: s.optional(s.string()),
      _keysMap: {
        name: "Name",
        description: "Description",
        title: "Title",
      },
    },
    { additionalProperties: s.json() },
  );
