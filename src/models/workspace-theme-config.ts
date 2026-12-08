import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workspaceThemeImagesSchema, type WorkspaceThemeImages } from "./workspace-theme-images.js";
import { workspaceThemePaletteSchema, type WorkspaceThemePalette } from "./workspace-theme-palette.js";
import {
  workspaceThemeTypographySchema,
  type WorkspaceThemeTypography,
} from "./workspace-theme-typography.js";

export type WorkspaceThemeConfig = {
  palette?: WorkspaceThemePalette;
  images?: WorkspaceThemeImages;
  typography?: WorkspaceThemeTypography;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceThemeConfigSchema: Schema<WorkspaceThemeConfig> = s.object<WorkspaceThemeConfig>(
  {
    palette: s.optional(s.lazy(() => workspaceThemePaletteSchema)),
    images: s.optional(s.lazy(() => workspaceThemeImagesSchema)),
    typography: s.optional(s.lazy(() => workspaceThemeTypographySchema)),
    _keysMap: {
      palette: "Palette",
      images: "Images",
      typography: "Typography",
    },
  },
  { additionalProperties: s.json() },
);
