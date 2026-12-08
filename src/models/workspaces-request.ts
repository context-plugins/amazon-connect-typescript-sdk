import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceThemeSchema, type WorkspaceTheme } from "./workspace-theme.js";

export type WorkspacesRequest = {
  /**
   * The name of the workspace. Must be unique within the instance and can contain 1-127 characters.
   */
  name: string;
  /** The description of the workspace. Maximum length is 250 characters. */
  description?: string;
  theme?: WorkspaceTheme;
  /** The title displayed for the workspace. */
  title?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesRequestSchema: Schema<WorkspacesRequest> = s.object<WorkspacesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    theme: s.optional(s.lazy(() => workspaceThemeSchema)),
    title: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      theme: "Theme",
      title: "Title",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
