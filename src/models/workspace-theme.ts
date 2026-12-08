import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceThemeConfigSchema, type WorkspaceThemeConfig } from "./workspace-theme-config.js";

export type WorkspaceTheme = {
  light?: WorkspaceThemeConfig;
  dark?: WorkspaceThemeConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceThemeSchema: Schema<WorkspaceTheme> = s.object<WorkspaceTheme>(
  {
    light: s.optional(s.lazy(() => workspaceThemeConfigSchema)),
    dark: s.optional(s.lazy(() => workspaceThemeConfigSchema)),
    _keysMap: {
      light: "Light",
      dark: "Dark",
    },
  },
  { additionalProperties: s.json() },
);
