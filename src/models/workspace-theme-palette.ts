import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paletteCanvasSchema, type PaletteCanvas } from "./palette-canvas.js";
import { paletteHeaderSchema, type PaletteHeader } from "./palette-header.js";
import { paletteNavigationSchema, type PaletteNavigation } from "./palette-navigation.js";
import { palettePrimarySchema, type PalettePrimary } from "./palette-primary.js";

export type WorkspaceThemePalette = {
  header?: PaletteHeader;
  navigation?: PaletteNavigation;
  canvas?: PaletteCanvas;
  primary?: PalettePrimary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceThemePaletteSchema: Schema<WorkspaceThemePalette> = s.object<WorkspaceThemePalette>(
  {
    header: s.optional(s.lazy(() => paletteHeaderSchema)),
    navigation: s.optional(s.lazy(() => paletteNavigationSchema)),
    canvas: s.optional(s.lazy(() => paletteCanvasSchema)),
    primary: s.optional(s.lazy(() => palettePrimarySchema)),
    _keysMap: {
      header: "Header",
      navigation: "Navigation",
      canvas: "Canvas",
      primary: "Primary",
    },
  },
  { additionalProperties: s.json() },
);
