import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaletteNavigation = {
  /** The background color of the navigation area. */
  background?: string;
  /** The background color when hovering over navigation text. */
  textBackgroundHover?: string;
  /** The background color for active navigation items. */
  textBackgroundActive?: string;
  /** The text color in the navigation area. */
  text?: string;
  /** The text color when hovering over navigation items. */
  textHover?: string;
  /** The text color for active navigation items. */
  textActive?: string;
  /** Whether to invert the colors of action buttons in the navigation area. */
  invertActionsColors?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paletteNavigationSchema: Schema<PaletteNavigation> = s.object<PaletteNavigation>(
  {
    background: s.optional(s.string()),
    textBackgroundHover: s.optional(s.string()),
    textBackgroundActive: s.optional(s.string()),
    text: s.optional(s.string()),
    textHover: s.optional(s.string()),
    textActive: s.optional(s.string()),
    invertActionsColors: s.optional(s.boolean()),
    _keysMap: {
      background: "Background",
      textBackgroundHover: "TextBackgroundHover",
      textBackgroundActive: "TextBackgroundActive",
      text: "Text",
      textHover: "TextHover",
      textActive: "TextActive",
      invertActionsColors: "InvertActionsColors",
    },
  },
  { additionalProperties: s.json() },
);
