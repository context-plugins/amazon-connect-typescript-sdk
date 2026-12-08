import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceThemeSchema, type WorkspaceTheme } from "./workspace-theme.js";

export type WorkspacesThemeRequest = {
  theme?: WorkspaceTheme;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesThemeRequestSchema: Schema<WorkspacesThemeRequest> = s.object<WorkspacesThemeRequest>(
  {
    theme: s.optional(s.lazy(() => workspaceThemeSchema)),
    _keysMap: {
      theme: "Theme",
    },
  },
  { additionalProperties: s.json() },
);
