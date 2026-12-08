import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaletteCanvas = {
  /** The background color for container elements. */
  containerBackground?: string;
  /** The background color for page elements. */
  pageBackground?: string;
  /** The background color for active elements. */
  activeBackground?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paletteCanvasSchema: Schema<PaletteCanvas> = s.object<PaletteCanvas>(
  {
    containerBackground: s.optional(s.string()),
    pageBackground: s.optional(s.string()),
    activeBackground: s.optional(s.string()),
    _keysMap: {
      containerBackground: "ContainerBackground",
      pageBackground: "PageBackground",
      activeBackground: "ActiveBackground",
    },
  },
  { additionalProperties: s.json() },
);
