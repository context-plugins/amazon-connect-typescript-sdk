import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImagesLogo = {
  /** The default logo image displayed in the workspace. */
  default?: string;
  /** The favicon image displayed in the browser tab. */
  favicon?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imagesLogoSchema: Schema<ImagesLogo> = s.object<ImagesLogo>(
  {
    default: s.optional(s.string()),
    favicon: s.optional(s.string()),
    _keysMap: {
      default: "Default",
      favicon: "Favicon",
    },
  },
  { additionalProperties: s.json() },
);
