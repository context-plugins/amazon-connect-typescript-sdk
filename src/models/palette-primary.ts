import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PalettePrimary = {
  /** The default primary color used throughout the workspace. */
  default?: string;
  /** The primary color used for active states. */
  active?: string;
  /** The text color that contrasts with the primary color for readability. */
  contrastText?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const palettePrimarySchema: Schema<PalettePrimary> = s.object<PalettePrimary>(
  {
    default: s.optional(s.string()),
    active: s.optional(s.string()),
    contrastText: s.optional(s.string()),
    _keysMap: {
      default: "Default",
      active: "Active",
      contrastText: "ContrastText",
    },
  },
  { additionalProperties: s.json() },
);
