import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaletteHeader = {
  /** The background color of the header. */
  background?: string;
  /** The text color in the header. */
  text?: string;
  /** The text color when hovering over header elements. */
  textHover?: string;
  /** Whether to invert the colors of action buttons in the header. */
  invertActionsColors?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paletteHeaderSchema: Schema<PaletteHeader> = s.object<PaletteHeader>(
  {
    background: s.optional(s.string()),
    text: s.optional(s.string()),
    textHover: s.optional(s.string()),
    invertActionsColors: s.optional(s.boolean()),
    _keysMap: {
      background: "Background",
      text: "Text",
      textHover: "TextHover",
      invertActionsColors: "InvertActionsColors",
    },
  },
  { additionalProperties: s.json() },
);
